package db.updater;

import javax.swing.JButton;
import javax.swing.JTabbedPane;
import javax.swing.JTextArea;
import java.awt.TextArea;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.sql.Connection;
import java.sql.SQLException;

public class CreateDatabaseActionListeners implements ActionListener {
    CreateNewDatabase createNewDatabaseGUI;

    public CreateDatabaseActionListeners(CreateNewDatabase createNewDatabase) {
        this.createNewDatabaseGUI = createNewDatabase;
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        switch (e.getActionCommand().toLowerCase()) {
            case "next":
                performNextButtonClick(e);
                break;
            case "back":
                performPreviousButtonClick(e);
                break;
            case "cancel":
                createNewDatabaseGUI.dispose();
                break;
            case "finish":
                performFinishButtonClick();
                break;
            default:
                break;
        }
    }

    private void performNextButtonClick (ActionEvent e) {
        int selectedTab = createNewDatabaseGUI.getTabs().getSelectedIndex();
        if(selectedTab >= 2) return;
        JTabbedPane tab = createNewDatabaseGUI.getTabs();
        tab.setEnabledAt(selectedTab,false);
        tab.setEnabledAt(++selectedTab,true);
        tab.setSelectedIndex(selectedTab);
        JButton  button = (JButton) e.getSource();
        if(selectedTab > 0) {
            createNewDatabaseGUI.getBackButton().setEnabled(true);
        }
        if(selectedTab ==  2) {
            button.setEnabled(false);
            createNewDatabaseGUI.getFinishButton().setEnabled(true);
            JTextArea summary = createNewDatabaseGUI.getSummaryTextArea();
            summary.setText("A new " + createNewDatabaseGUI.getDatabaseName().getText() + "Will be created");
            if(createNewDatabaseGUI.getNewUserCheckBox().isSelected()) {
                summary.append(" for user " + createNewDatabaseGUI.getUsernameTextField().getText());
            }
        }
    }

    private void performPreviousButtonClick(ActionEvent e) {
        int selectedTab = createNewDatabaseGUI.getTabs().getSelectedIndex();
        if(selectedTab == 0 ) return;
        JTabbedPane tab = createNewDatabaseGUI.getTabs();
        tab.setEnabledAt(selectedTab,false);
        tab.setEnabledAt(--selectedTab,true);
        tab.setSelectedIndex(selectedTab);

        JButton  button = (JButton) e.getSource();
        if(selectedTab == 0) {
            button.setEnabled(false);
        }
        if(selectedTab < 2) {
            createNewDatabaseGUI.getNextButton().setEnabled(true);
            createNewDatabaseGUI.getFinishButton().setEnabled(false);
        }
    }

    private void performFinishButtonClick() {
        String databaseType = String.valueOf(createNewDatabaseGUI.getDatabaseType().getSelectedItem());
        String hostName = createNewDatabaseGUI.getHostName().getText();
        String databaseName = createNewDatabaseGUI.getDatabaseName().getText();
        String dbaUsername = createNewDatabaseGUI.getDbaUsername().getText();
        String dbaPassword = String.valueOf(createNewDatabaseGUI.getDbaPasswordField().getPassword());
        String schemaType = String.valueOf(createNewDatabaseGUI.getSchemaType().getSelectedItem());
        boolean isNewUser = createNewDatabaseGUI.getNewUserCheckBox().isSelected();
        String username = createNewDatabaseGUI.getUsernameTextField().getText();
        String password = String.valueOf(createNewDatabaseGUI.getPasswordField().getPassword());
        boolean saveConnection = createNewDatabaseGUI.getSaveConnectionCheckBox().isSelected();
        TextArea logs = createNewDatabaseGUI.getLogs();
        ConnectionSettings connectionSettings = new ConnectionSettings(hostName, dbaUsername, dbaPassword, null, databaseType);
        String sql = "CREATE DATABASE " + databaseName;
        logs.append("\nCreating new Database "+ databaseName+"\n");

        StringBuilder userSQL = new StringBuilder(1024);
        StringBuilder loginSQL = new StringBuilder(1024);
        if(isNewUser) {
            loginSQL.append("CREATE LOGIN ");
            loginSQL.append(username);
            loginSQL.append(" WITH PASSWORD = '");
            loginSQL.append(password);
            loginSQL.append("'");

            userSQL.append("CREATE USER ");
            userSQL.append(username);
            userSQL.append(" FOR LOGIN ");
            userSQL.append(username);
            userSQL.append("\n\nEXEC sp_addrolemember N'db_datawriter', N'");
            userSQL.append(username);
            userSQL.append("'");
            //System.out.println(userSQL.toString());
        }

        try {
            Connection connection = DatabaseConnection.makeConnection(connectionSettings);
            DatabaseConnection.runSql(connection,sql, logs);
            connectionSettings.setDatabaseName(databaseName);
            connection = DatabaseConnection.makeConnection(connectionSettings);
            if(isNewUser) {
                DatabaseConnection.runSql(connection,loginSQL.toString(), logs);
                DatabaseConnection.runSql(connection,userSQL.toString(), logs);
            }

            logs.append("DatabaseCreated\n");
            if("default".equalsIgnoreCase(schemaType)) {
                DatabaseConnection.runSQLScrips("Default", logs);
            }
            if("demo".equalsIgnoreCase(schemaType)) {
                DatabaseConnection.runSQLScrips("Demo", logs);
            }
            if(saveConnection) {
                DatabaseConnection.saveConnection(connectionSettings);
            }
            connection.close();
        } catch (SQLException e) {
            logs.append("\nError Running Sql : "+ e.getMessage());
        } catch (Exception e) {
            logs.append("Connection Rejected");
        }
        createNewDatabaseGUI.dispose();
    }
}
