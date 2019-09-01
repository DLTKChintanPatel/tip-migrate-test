package db.updater;

import java.awt.FileDialog;
import java.awt.TextArea;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.Objects;

public class MainMenuActionListeners implements ActionListener {
    private MainMenu mainMenu;

    public MainMenuActionListeners(MainMenu mainMenu) {
        this.mainMenu = mainMenu;
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        switch (e.getActionCommand().toLowerCase()) {
            case "update":
                //DatabaseConnection.runSQLScrips("das");
                break;
            case "connect":
                new ConnectToDatabase();
                break;
            case "license":
                applyLicense();
                break;
            default:
                break;
        }
    }

    private void applyLicense() {
        TextArea logs = mainMenu.getLogs();
        FileDialog fd = new FileDialog(mainMenu);
        String currentDirectory = System.getProperty("user.dir");
        fd.setDirectory(currentDirectory+"\\resources\\licenses");
        fd.setVisible(true);
        if(!Objects.isNull(fd.getFile())) {
            String filePath = fd.getDirectory()+fd.getFile();
            try {
                System.out.println(filePath);
                String content = new String(Files.readAllBytes(Paths.get(filePath)), StandardCharsets.UTF_8);
                ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
                Connection connection = DatabaseConnection.makeConnection(connectionSettings);
                DatabaseConnection.runSql(connection,content, mainMenu.getLogs());
            } catch (IOException ex) {
                ex.printStackTrace();
            } catch (SQLException ex) {
                logs.append("\\n Error Running SQL " + ex.getMessage());
            } catch (Exception ex) {
                logs.append("\n\nConnection failed");
            }
        } else {
            System.out.println("Canceled the file choice");
        }
    }
}
