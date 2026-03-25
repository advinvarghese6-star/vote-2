import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class TestTime {
    public static void main(String[] args) {
        String isoZ = "2026-03-24T15:03:00.000Z";
        try {
            LocalDateTime ldt = LocalDateTime.parse(isoZ, DateTimeFormatter.ISO_DATE_TIME);
            System.out.println("Parsed: " + ldt);
        } catch (Exception e) {
            System.out.println("Error parsing ISO Z to LocalDateTime: " + e.getMessage());
        }

        String isoNoZ = "2026-03-24T15:03:00";
        LocalDateTime ldt2 = LocalDateTime.parse(isoNoZ, DateTimeFormatter.ISO_DATE_TIME);
        System.out.println("Parsed No Z: " + ldt2);
        
        System.out.println("Local now: " + LocalDateTime.now());
    }
}
