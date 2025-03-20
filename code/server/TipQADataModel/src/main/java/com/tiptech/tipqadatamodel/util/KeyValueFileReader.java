import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class KeyValueFileReader {
    public static void main(String[] args) {
        if (args.length >= 2) {
            String filePath = args[0];
            String searchKey = args[1];
            try {
                Path path = Paths.get(filePath);
                String content = new String(Files.readAllBytes(path));
                Pattern pattern = Pattern.compile(searchKey + "=\"([^\"]+)\"");
                Matcher matcher = pattern.matcher(content);
                if (matcher.find()) {
                    String matchedValue = "Pattern not found in the file.";
                    if(searchKey.equals("port")) {
                        if(matcher.find()) {
                            matchedValue = matcher.group(1);
                        }
                    } else {
                        matchedValue = matcher.group(1);
                    }
                    System.out.println(matchedValue);
                } else if( args.length == 3) {
                    searchKey = args[2];
                    pattern = Pattern.compile(searchKey + "=\"([^\"]+)\"");
                    matcher = pattern.matcher(content);
                    if(matcher.find()) {
                        String matchedValue = matcher.group(1);
                        System.out.println(matchedValue);
                    } else {
                        System.out.println("Pattern not found in the file.");
                    }
                } else {
                    System.out.println("Pattern not found in the file.");
                }
            } catch (IOException e) {
                System.err.println("An error occurred while reading the file: " + e.getMessage());
            }
        }  else {
            System.out.println("Exactly two arguments are required: <file-path> <search-key>");
        }
    }
}

