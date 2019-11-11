package com.tiptech.dbupdaterapplication;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;

import javax.swing.JButton;
import javax.swing.JOptionPane;
import javax.swing.JTabbedPane;
import javax.swing.JTextArea;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.sql.Connection;
import java.sql.SQLException;

public class CreateDatabaseActionListeners implements ActionListener {
    private CreateNewDatabase createNewDatabaseGUI;
    private MainMenu mainMenu;

    public CreateDatabaseActionListeners(CreateNewDatabase createNewDatabase, MainMenu mainMenu) {
        this.createNewDatabaseGUI = createNewDatabase;
        this.mainMenu = mainMenu;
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
        String databaseType = String.valueOf(createNewDatabaseGUI.getDatabaseType().getSelectedItem());
        String databaseName = createNewDatabaseGUI.getDatabaseName().getText();
        if(selectedTab == 0) {
            if(databaseName.isEmpty()) {
                showError("Enter Database Name");
                return;
            }
            if("oracle".equalsIgnoreCase(databaseType)) {
                createNewDatabaseGUI.getUsernameTextField().setText(databaseName);
                createNewDatabaseGUI.getUsernameTextField().setEditable(false);
                createNewDatabaseGUI.getNewUserCheckBox().setSelected(true);
                createNewDatabaseGUI.getNewUserCheckBox().setEnabled(false);
            }
        }

        if(selectedTab ==  1) {
            boolean isNewUser = createNewDatabaseGUI.getNewUserCheckBox().isSelected();
            String username = createNewDatabaseGUI.getUsernameTextField().getText();
            String password = String.valueOf(createNewDatabaseGUI.getPasswordField().getPassword());
            if(isNewUser) {
                if(username.isEmpty() || password.isEmpty()) {
                    showError("Enter Username and Password");
                    return;
                }
            }
        }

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
            summary.setText("A new " + createNewDatabaseGUI.getDatabaseName().getText() + " Will be created");
            String user = createNewDatabaseGUI.getDbaUsername().getText();
            if(createNewDatabaseGUI.getNewUserCheckBox().isSelected()) {
                user = createNewDatabaseGUI.getUsernameTextField().getText();
            }
            summary.append(" for user " + user);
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
        ConnectionSettings connectionSettings = new ConnectionSettings(hostName, dbaUsername, dbaPassword, null, databaseType);



        Log.appendLog("\n");
        Log.appendLog("Creating new Database "+ databaseName+"\n");

        String userSql = null;
        if(isNewUser) {
            if(username.isEmpty() || password.isEmpty()) {
                JOptionPane.showMessageDialog(createNewDatabaseGUI,
                        "Please Enter Username and Password.",
                        "Warning",
                        JOptionPane.WARNING_MESSAGE);
                return;
            }

            if("mssql".equalsIgnoreCase(databaseType)) userSql = userSqlForMsSql(username, password);
            else if("oracle".equalsIgnoreCase(databaseType)) userSql = userSqlForOracle(username, password);
        }

        try {
            Connection connection = DatabaseConnection.makeConnection(connectionSettings);
            if("mssql".equalsIgnoreCase(databaseType)){
                String sql = "CREATE DATABASE " + databaseName;
                DatabaseConnection.runSql(connection,sql);
                connectionSettings.setDatabaseName(databaseName);
                connection = DatabaseConnection.makeConnection(connectionSettings);
                if(isNewUser) {
                    DatabaseConnection.runSql(connection,userSql);
                    connectionSettings.setUserName(username);
                    connectionSettings.setPassword(password);
                    connection = DatabaseConnection.makeConnection(connectionSettings);
                }
            }
            else {
                //DatabaseConnection.runSql(connection,"alter session set \"_ORACLE_SCRIPT\"=true");
                DatabaseConnection.runSql(connection,userSql);
                DatabaseConnection.runSql(connection,"grant create session, create table, create view, CONNECT, RESOURCE, alter session TO  " + username);
                DatabaseConnection.runSql(connection,"alter user " + username + " default role ALL");
                DatabaseConnection.runSql(connection,"alter user "+ username+ " default tablespace users\n" +
                        "quota unlimited on users");
                DatabaseConnection.runSql(connection,"grant DBA to " + username);
                connectionSettings.setUserName(username);
                connectionSettings.setPassword(password);
                connection = DatabaseConnection.makeConnection(connectionSettings);
            }

            Log.appendLog("Database Created");

            createDatabaseTablesFromHibernateFiles(connectionSettings);

            if("default".equalsIgnoreCase(schemaType)) {
                DatabaseConnection.runSQLScripts(connectionSettings,databaseType,"Default");
            }
            else if("demo".equalsIgnoreCase(schemaType)) {
                DatabaseConnection.runSQLScripts(connectionSettings,databaseType,"Default");
                DatabaseConnection.runSQLScripts(connectionSettings,databaseType,"Demo");
            } else {
                showError("Schema Type "+ schemaType + " Not Implemented");
                return;
            }

            if(saveConnection) {
                try {
                    DatabaseConnection.saveConnection(connectionSettings);
                    mainMenu.checkConnection();
                    mainMenu.checkVersion();
                } catch (Exception e) {
                    Log.appendLog("Error Saving Connection : "+ e.getMessage());
                }
            }
            connection.close();
        } catch (SQLException e) {
            Log.appendLog("Error Running Sql : "+ e.getMessage());
        } catch (Exception e) {
            if(e.getMessage().equals("Directory Not Found")) showError(e.getMessage());
            else Log.appendLog("Connection Error");
        }
        createNewDatabaseGUI.dispose();
    }

    private String userSqlForMsSql(String username, String password) {
        StringBuilder userSQL = new StringBuilder(1024);
        userSQL.append("CREATE LOGIN ");
        userSQL.append(username);
        userSQL.append(" WITH PASSWORD = '");
        userSQL.append(password);
        userSQL.append("'");
        userSQL.append("\n\n");
        userSQL.append("CREATE USER ");
        userSQL.append(username);
        userSQL.append(" FOR LOGIN ");
        userSQL.append(username);
        userSQL.append("\n\nEXEC sp_addrolemember N'db_owner', N'");
        userSQL.append(username);
        userSQL.append("'");
        return  userSQL.toString();
    }

    private String userSqlForOracle(String username, String password) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("CREATE USER ");
        sql.append(username);
        sql.append(" IDENTIFIED BY \"");
        sql.append(password);
        sql.append("\"");
        sql.append(" profile DEFAULT ");
        sql.append(" account unlock ");
        System.out.println(sql.toString());
        return  sql.toString();
    }

    private void showError(String errorMessage) {
        JOptionPane.showMessageDialog(createNewDatabaseGUI,
                errorMessage,
                "Error",
                JOptionPane.ERROR_MESSAGE);
    }

    private void createDatabaseTablesFromHibernateFiles(ConnectionSettings connectionSettings) {
        try {
            SessionFactory sessionFactory = DatabaseConnection.getSessionFactoryForConfiguration(connectionSettings);
            Session session = sessionFactory.openSession();
            Transaction transaction = session.beginTransaction();

            transaction.commit();
            Log.appendLog("Database tables created successfully");
            sessionFactory.close();
            session.close();
        } catch (Exception e) {
            Log.appendLog("Error to creating database tables for hibernate file : "+ e.getMessage());
        }
    }
}
