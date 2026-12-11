package com.examsphere.service;

import com.examsphere.model.ExamRoom;
import com.examsphere.model.SeatAssignment;
import com.examsphere.storage.FileStorageService;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service managing examination room capacities, student seating allocations,
 * and overflow prevention.
 *
 * @author EduAsset Team
 * @version 1.0
 */
public class SeatAllocationService {

    private static SeatAllocationService instance;

    private final FileStorageService storage;
    private final List<ExamRoom> rooms;
    private final List<SeatAssignment> seatAssignments;

    private SeatAllocationService() {
        this.storage = FileStorageService.getInstance();
        this.rooms = new ArrayList<>(storage.loadRooms());
        this.seatAssignments = new ArrayList<>(storage.loadSeatAssignments());
        if (this.rooms.isEmpty()) {
            seedInitialRooms();
        }
    }

    public static synchronized SeatAllocationService getInstance() {
        if (instance == null) {
            instance = new SeatAllocationService();
        }
        return instance;
    }

    public synchronized void resetToSampleData() {
        this.rooms.clear();
        this.seatAssignments.clear();
        seedInitialRooms();
    }

    private void seedInitialRooms() {
        ExamRoom r1 = new ExamRoom("KT-320", "Kobi Sufia Kamal Bhaban", 40);
        r1.addFacility("Projector");
        r1.addFacility("Air Conditioned");
        r1.addFacility("CCTV Surveillance");

        ExamRoom r2 = new ExamRoom("KT-321", "Kobi Sufia Kamal Bhaban", 35);
        r2.addFacility("Air Conditioned");
        r2.addFacility("CCTV Surveillance");

        ExamRoom r3 = new ExamRoom("AB-402", "Academic Building 4", 60);
        r3.addFacility("Projector");
        r3.addFacility("Smart Board");
        r3.addFacility("CCTV Surveillance");

        ExamRoom r4 = new ExamRoom("AB-105-LAB", "Academic Building 1 (CS Lab)", 30);
        r4.addFacility("30 Workstations");
        r4.addFacility("Projector");
        r4.addFacility("Air Conditioned");

        rooms.add(r1);
        rooms.add(r2);
        rooms.add(r3);
        rooms.add(r4);
        storage.saveRooms(rooms);

        // Seed sample seat assignments across scheduled exams
        seatAssignments.add(new SeatAssignment("SA-001", "EX-2026-001", "KT-320", "252-15-869", 1));
        seatAssignments.add(new SeatAssignment("SA-002", "EX-2026-001", "KT-320", "252-15-035", 2));
        seatAssignments.add(new SeatAssignment("SA-003", "EX-2026-001", "KT-320", "252-15-070", 3));
        seatAssignments.add(new SeatAssignment("SA-004", "EX-2026-001", "KT-320", "252-15-170", 4));
        seatAssignments.add(new SeatAssignment("SA-005", "EX-2026-002", "AB-105-LAB", "252-15-869", 1));
        seatAssignments.add(new SeatAssignment("SA-006", "EX-2026-002", "AB-105-LAB", "252-15-035", 2));
        seatAssignments.add(new SeatAssignment("SA-007", "EX-2026-002", "AB-105-LAB", "252-15-070", 3));
        seatAssignments.add(new SeatAssignment("SA-008", "EX-2026-003", "KT-321", "252-15-201", 1));
        seatAssignments.add(new SeatAssignment("SA-009", "EX-2026-003", "KT-321", "252-15-223", 2));
        storage.saveSeatAssignments(seatAssignments);
    }

    public synchronized void addRoom(ExamRoom room) {
        if (room == null || room.getRoomId() == null) return;
        if (getRoomById(room.getRoomId()) == null) {
            rooms.add(room);
            storage.saveRooms(rooms);
        }
    }

    public synchronized void updateRoom(ExamRoom room) {
        if (room == null) return;
        for (int i = 0; i < rooms.size(); i++) {
            if (rooms.get(i).getRoomId().equalsIgnoreCase(room.getRoomId())) {
                rooms.set(i, room);
                storage.saveRooms(rooms);
                return;
            }
        }
    }

    public synchronized List<ExamRoom> getAllRooms() {
        return new ArrayList<>(rooms);
    }

    public synchronized ExamRoom getRoomById(String roomId) {
        if (roomId == null) return null;
        for (ExamRoom r : rooms) {
            if (r.getRoomId().equalsIgnoreCase(roomId.trim())) {
                return r;
            }
        }
        return null;
    }

    /**
     * Allocates seats to a list of students for an exam, checking room capacity.
     */
    public synchronized void allocateSeats(String examId, String roomId, List<String> studentIds) {
        ExamRoom room = getRoomById(roomId);
        if (room == null || studentIds == null) return;

        removeAllocation(examId);

        int max = Math.min(room.getCapacity(), studentIds.size());
        for (int i = 0; i < max; i++) {
            String studentId = studentIds.get(i);
            String seatId = "SA-" + examId + "-" + (i + 1);
            SeatAssignment sa = new SeatAssignment(seatId, examId, roomId, studentId, i + 1);
            seatAssignments.add(sa);
        }
        storage.saveSeatAssignments(seatAssignments);
    }

    public synchronized List<SeatAssignment> getSeatsByExam(String examId) {
        if (examId == null) return new ArrayList<>();
        return seatAssignments.stream()
                .filter(s -> examId.equalsIgnoreCase(s.getExamId()))
                .collect(Collectors.toList());
    }

    public synchronized int getAvailableSeats(String roomId, String examId) {
        ExamRoom room = getRoomById(roomId);
        if (room == null) return 0;
        int occupied = (int) seatAssignments.stream()
                .filter(s -> examId.equalsIgnoreCase(s.getExamId()) && roomId.equalsIgnoreCase(s.getRoomId()))
                .count();
        return Math.max(0, room.getCapacity() - occupied);
    }

    public synchronized void deleteRoom(String roomId) {
        if (roomId == null) return;
        rooms.removeIf(r -> r.getRoomId().equalsIgnoreCase(roomId.trim()));
        storage.saveRooms(rooms);
    }

    public synchronized void updateSeatAssignment(String examId, String studentId, String newRoomId, int newSeatNumber) {
        if (examId == null || studentId == null) return;
        for (SeatAssignment sa : seatAssignments) {
            if (examId.equalsIgnoreCase(sa.getExamId()) && studentId.equalsIgnoreCase(sa.getStudentId())) {
                sa.setRoomId(newRoomId);
                sa.setSeatNumber(newSeatNumber);
                storage.saveSeatAssignments(seatAssignments);
                return;
            }
        }
    }

    public synchronized void removeAllocation(String examId) {
        if (examId == null) return;
        seatAssignments.removeIf(s -> examId.equalsIgnoreCase(s.getExamId()));
        storage.saveSeatAssignments(seatAssignments);
    }
}

