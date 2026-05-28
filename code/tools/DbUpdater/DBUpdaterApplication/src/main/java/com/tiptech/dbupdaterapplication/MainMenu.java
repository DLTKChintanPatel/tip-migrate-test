// LINT_TAG 82BEB0A6742CC15419C4BA02FF6DAF43E4331E9876D84CA1F22A2C56C953377E
package com.tiptech.dbupdaterapplication;

import javax.swing.AbstractButton;
import javax.swing.ImageIcon;
import javax.swing.JButton;
import javax.swing.JCheckBox;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JOptionPane;
import javax.swing.JPanel;
import javax.swing.JProgressBar;
import javax.swing.JScrollPane;
import javax.swing.JTextField;
import javax.swing.JTextPane;
import java.awt.Cursor;
import java.awt.Dimension;
import java.awt.Font;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.awt.event.MouseAdapter;
import java.awt.event.MouseEvent;
import java.io.File;
import java.net.URL;
import java.sql.Connection;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;


public class MainMenu extends JFrame {

    private JButton connectToDatabaseButton ;
    private JButton updateDatabaseButton;
    private JButton compareDatabaseButton;
    private JButton  applyLicenceButton;
    private JButton createNewDatabaseButton;
    private JCheckBox manualInstallCheckBox;
    private JTextPane logs;
    private MainMenuActionListeners actionListeners;
    static JProgressBar progressBar;


    private JTextField directory;
    
    MainMenu that;

    public MainMenu() {
        that = this;
        actionListeners = new MainMenuActionListeners(this);
        this.createGui();
        repaint();
        boolean hasTipQADirectory = DbUpdaterHelper.checkTipQADirectory(this, "versionCheck", true);
        if(checkConnection() && hasTipQADirectory) {
            checkVersion(true, false);
            try {
                (new TriggerService()).enableTriggers();
            } catch (Exception ex) {
                Log.appendLog("Error occurred while enabling trigger : " + ex.getMessage(), ex);
            }
        }
    }

    private void createGui() {
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        URL iconURL = getClass().getResource("/Images/DeltekTip.png");
        if(iconURL != null) {
            ImageIcon icon = new ImageIcon(iconURL);
            setIconImage(icon.getImage());
        }
        setLayout(null);
        setResizable(false);
        setTitle("Db Updater");
        setSize(650, 600);
        setLocationRelativeTo(null);
        setVisible(true);
        JPanel panel = new JPanel(null);
        panel.setBounds(0,0,650,600);
        JPanel leftPanel = createLeftPanel();
        panel.add(leftPanel);
        JPanel  rightPanel = createRightPanel();
        panel.add(rightPanel);
        add(panel);
        repaint();
        
    }

    private JPanel createLeftPanel() {
        JPanel leftPanel = new JPanel(null);
        leftPanel.setBounds(0,0,450,620);

        connectToDatabaseButton = new JButton("Checking Connection ... ");
        connectToDatabaseButton.setFont(new Font("Arial",Font.PLAIN,10));
        connectToDatabaseButton.setBounds(5,10,190,40);
        connectToDatabaseButton.setEnabled(false);
        connectToDatabaseButton.setActionCommand("connect");
        connectToDatabaseButton.addActionListener(actionListeners);
        leftPanel.add(connectToDatabaseButton);

        updateDatabaseButton = new JButton("Update");
        updateDatabaseButton.setFont(new Font("Arial",Font.PLAIN,10));
        updateDatabaseButton.setBounds(260,10,190,40);
        updateDatabaseButton.setActionCommand("update");
        updateDatabaseButton.setEnabled(false);
        updateDatabaseButton.addActionListener(actionListeners);
        leftPanel.add(updateDatabaseButton);

        JLabel directoryLabel = new JLabel("TipQA Directory");
        directoryLabel.setBounds(5,60,100,20);
        leftPanel.add(directoryLabel);

        manualInstallCheckBox = new JCheckBox("Manual Install");
        manualInstallCheckBox.setBounds(5,90,150,20);
        manualInstallCheckBox.setSelected(Settings.isManualInstall);

        manualInstallCheckBox.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent actionEvent) {
                AbstractButton abstractButton = (AbstractButton) actionEvent
                        .getSource();
                boolean isSelected = abstractButton.getModel().isSelected();
                if(isSelected) {
                    directory.setEnabled(true);
                    directory.setText(Settings.directory);
                } else {
                    boolean hasUserAcceptedWarning = warnUserAboutDirectoryChange();
                    if(!hasUserAcceptedWarning) {
                        manualInstallCheckBox.setSelected(true);
                        return;
                    }
                    manualInstallCheckBox.setSelected(false);
                    directory.setEnabled(false);
                    directory.setText("");
                    Utils.saveDirectory("");
                    Settings.directory = Settings.currentDirectory + File.separator + Settings.defaultTipQAWarExtractedFolder;
                }
                validate();
                repaint();
            }
        });
        leftPanel.add(manualInstallCheckBox);

        directory = new JTextField();
        directory.setEditable(false);
        directory.setBounds(100,60,350,25);
        directory.setCursor(Cursor.getPredefinedCursor(Cursor.HAND_CURSOR));
        directory.setEnabled(false);
        if (manualInstallCheckBox.isSelected()) {
            directory.setText(Settings.directory);
            directory.setEnabled(true);
        }
        directory.addMouseListener(new MouseAdapter() {
            @Override
            public void mouseClicked(MouseEvent e) {
                if (!manualInstallCheckBox.isSelected()) {
                    return;
                }
                super.mouseClicked(e);
                String folderPath = Utils.selectDirectory(directory.getText());
                if (!folderPath.isEmpty()) {
                    String dbScripts = folderPath
                            +File.separator
                            +"WEB-INF"
                            +File.separator
                            +"database_scripts";

                    File dbUpdaterFolder = new File(dbScripts);
                    if(!dbUpdaterFolder.exists()) {
                        manualInstallCheckBox.setSelected(false);
                        directory.setEnabled(false);
                        System.out.println(dbScripts);

                        //@TODO Show an error
                        directory.setText("");
                        JOptionPane.showMessageDialog(that,
                                "Please select a valid application directory",
                                "Error",
                                JOptionPane.ERROR_MESSAGE);

                    }
                    else{
                        directory.setText(folderPath);
                        Settings.directory = folderPath;
                        Utils.saveDirectory(folderPath);
                        checkVersion();
                    }
                }
            }
        });

        leftPanel.add(directory);

        logs = Log.getInstance();
        logs.setEditable(false);
        JScrollPane logScrollPane = new JScrollPane(logs);
        logScrollPane.setVerticalScrollBarPolicy(
                JScrollPane.VERTICAL_SCROLLBAR_AS_NEEDED);
        logScrollPane.setHorizontalScrollBarPolicy(
                JScrollPane.HORIZONTAL_SCROLLBAR_AS_NEEDED);
        logScrollPane.setPreferredSize(new Dimension(250, 155));
        logScrollPane.setMinimumSize(new Dimension(10, 10));
        logScrollPane.setBounds(5,120,445,400);
        progressBar = new JProgressBar(0, 100);
        progressBar.setValue(0);
        progressBar.setBounds(5, 530, 445, 25);
        progressBar.setStringPainted(true);
        progressBar.setVisible(false);
        leftPanel.add(progressBar);
        leftPanel.add(logScrollPane);
        return leftPanel;
    }

    public static void initForHeadless() {
        if (progressBar == null) {
            progressBar = new JProgressBar();
        }
    }

    public static void initiateProgressBar(int max){
        progressBar.setValue(0);
        progressBar.setMaximum(max);
        progressBar.setVisible(true);
        progressBar.setIndeterminate(false);
        progressBar.setString(null);
    }

    public static void initiateIndeterminateProgressBar(String text){
        progressBar.setValue(0);
        progressBar.setMaximum(0);
        progressBar.setVisible(true);
        progressBar.setIndeterminate(true);
        progressBar.setString(text);
    }

    public static void addToProgressBar(int increment) {
        progressBar.setValue(progressBar.getValue() + increment);
    }

    public static void completeProgressBar(){
        progressBar.setVisible(false);
    }

    private JPanel createRightPanel() {
        JPanel rightPanel = new JPanel(null);
        rightPanel.setBounds(455,0,200,650);

        compareDatabaseButton = new JButton("Compare Database");
        compareDatabaseButton.setFont(new Font("Arial",Font.PLAIN,10));
        compareDatabaseButton.setBounds(15,90,150,35);
        compareDatabaseButton.setActionCommand("compare");
        compareDatabaseButton.addActionListener(actionListeners);
        rightPanel.add(compareDatabaseButton);

        applyLicenceButton = new JButton("Apply License");
        applyLicenceButton.setFont(new Font("Arial",Font.PLAIN,10));
        applyLicenceButton.setBounds(15,150,150,35);
        applyLicenceButton.setActionCommand("license");
        applyLicenceButton.addActionListener(actionListeners);
        rightPanel.add(applyLicenceButton);

        createNewDatabaseButton = new JButton("Create New Database");
        createNewDatabaseButton.setFont(new Font("Arial",Font.PLAIN,10));
        createNewDatabaseButton.setBounds(15,210,150,35);
        createNewDatabaseButton.setActionCommand("create");
        createNewDatabaseButton.addActionListener(actionListeners);
        rightPanel.add(createNewDatabaseButton);

        return rightPanel;
    }

    public boolean checkConnection() {
        ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
        boolean isConnected = false;
        try {
            Connection connection = DatabaseConnection.makeConnection(connectionSettings);
            String databseName = connectionSettings.getDatabaseName();
            if("oracle".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
                databseName = connectionSettings.getUserName();
            }
            connectToDatabaseButton.setText("Connected to "+databseName);
            isConnected = true;
            connection.close();
        } catch (Exception e) {
            connectToDatabaseButton.setText("Connect to a Database" );
            updateDatabaseButton.setEnabled(false);
        }
        connectToDatabaseButton.setEnabled(true);
        return isConnected;
    }

    public void enableDisableCreateDatabaseButton(boolean enable) {
        createNewDatabaseButton.setEnabled(enable);
    }
    
    public void enableDisableUpdateButton(boolean enable) {
        updateDatabaseButton.setEnabled(enable);
        enableDisableConnectionButton(enable);
    }

    public void enableDisableApplyLicenseButton(boolean enable) {
        applyLicenceButton.setEnabled(enable);
        enableDisableConnectionButton(enable);
    }

    public void enableDisableCompareButton(boolean enable) {
        compareDatabaseButton.setEnabled(enable);
        enableDisableConnectionButton(enable);
    }

    public void enableDisableConnectionButton(boolean enable) {
        connectToDatabaseButton.setEnabled(enable);
    }

    public String checkVersion() {
        return checkVersion(true, true);
    }

    public String checkVersion(boolean showErrorMessage, boolean showDirectoryWarning) {
        boolean hasTipQADirectory = DbUpdaterHelper.checkTipQADirectory(this, "versionCheck", showDirectoryWarning);
        if(hasTipQADirectory && checkConnection()) {
            String databaseVersion = getSQLUpdateVersion();
            String tipqaVersion = getTipQaVersion();

            if (tipqaVersion != null && (databaseVersion == null || Utils.compareVersion(databaseVersion, tipqaVersion) < 0)) {
                int input = -1;
                if (showErrorMessage) {
                    input = JOptionPane.showConfirmDialog(null,
                            "The Connected Database is a lower version than the TIPQA Application. Would you like to Update the Database to " + tipqaVersion,
                            "Warning!", JOptionPane.OK_CANCEL_OPTION);
                }

                updateDatabaseButton.setText("Update to: " + tipqaVersion);
                updateDatabaseButton.setEnabled(true);

                if (input == 0) {
                    updateDatabaseButton.doClick();
                }
            } else {
                updateDatabaseButton.setText("Update");
                updateDatabaseButton.setEnabled(true);
            }
            return tipqaVersion;
        }else {
            updateDatabaseButton.setEnabled(false);
        }

        return null;
    }

    protected String getSQLUpdateVersion() {
        String sql = "SELECT DISTINCT su.VERSION FROM SQL_UPDATE su WHERE su.COMPLETED IS NOT NULL";
        try {
            ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
            Connection connection = DatabaseConnection.makeConnection(connectionSettings);
            ResultSet sqlResult = DatabaseConnection.runSqlQuery(connection, sql);
            String maxVersion = null;
            boolean firstIteration = true;
            while (sqlResult.next()) {
                String version = sqlResult.getString(1);
                if (firstIteration) {
                    maxVersion = version;
                    firstIteration = false;
                }
                if (Utils.compareVersion(maxVersion, version) < 0) {
                    maxVersion = version;
                }
            }
            connection.close();
            return maxVersion;
        } catch (Exception e) {
            Log.appendLog("Error occurred while checking latest TIPQA version from database", e);
            e.printStackTrace();
            return null;
        }
    }

    public String getTipQaVersion() {
        String directory = Settings.directory;
        String versionFilePath = directory+"\\META-INF\\MANIFEST.MF";
        if(Settings.os.contains("linux")) {
            versionFilePath = versionFilePath.replaceAll("\\\\","/");
        }
        File versionFile = new File(versionFilePath);
        try {
            Scanner scanner = new Scanner(versionFile);
            while (scanner.hasNextLine()) {
                String input = scanner.nextLine();
                String[] splittedLine = input.split(": ");
                if(splittedLine.length != 2) {
					continue;
				}
                if("Build-Number".equalsIgnoreCase(splittedLine[0])) {
                    return extractCurretnVersionFromBuildNumber(splittedLine[1]);
                }
            }
            return  null;
        } catch (Exception e) {
           // System.out.println("MANIFEST.MF not found");
            Log.appendLog("Error occurred while checking TIPQA version from the application directory", e);
            return  null;
        }
    }

    private String extractCurretnVersionFromBuildNumber(String buildNumber) {
        if(buildNumber != null) {
            String extractedBuildNumber = "";
            for(int i=0; i<buildNumber.length(); i++) {
                if(buildNumber.charAt(i) == '.' || (buildNumber.charAt(i) >= '0' && buildNumber.charAt(i) <= '9')) {
                    extractedBuildNumber += buildNumber.charAt(i);
                }
            }

            buildNumber = extractedBuildNumber;
        }
        return buildNumber;
    }

    private boolean warnUserAboutDirectoryChange() {
        int userInput =  JOptionPane.showConfirmDialog(this,
                "Do you want to change your current directory to Default TipQA directory?",
                "Warning!", JOptionPane.YES_NO_OPTION);
        return userInput == 0;
    }

    public void setUpdateDatabaseButtonTitle(String buttonName) {
        updateDatabaseButton.setText(buttonName);
    }
}

