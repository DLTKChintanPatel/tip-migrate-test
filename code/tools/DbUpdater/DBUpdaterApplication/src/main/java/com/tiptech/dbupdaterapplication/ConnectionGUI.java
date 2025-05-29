package com.tiptech.dbupdaterapplication;

import com.tiptech.dbupdaterapplication.util.SqlSecurityUtil;
import javax.swing.ImageIcon;
import javax.swing.JButton;
import javax.swing.JComboBox;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JPanel;
import javax.swing.JPasswordField;
import javax.swing.JTextArea;
import javax.swing.JTextField;
import javax.swing.SwingConstants;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.awt.event.ItemEvent;
import java.awt.event.ItemListener;
import java.net.URL;
import java.sql.Connection;
import java.util.Objects;

public class ConnectionGUI extends JFrame {
    private JComboBox databaseType;
    private JTextField hostName;
    private JTextField databaseName;
    private JTextField dbaUsername;
    private JPasswordField dbaPasswordField;
    private JButton testConnection;
    private JTextArea testConnectionStatus;
    private Boolean isNewDatabase;
    public JLabel dbaUsernameLabel;
    public JLabel dbaPassWordLable;
    private PlaceHolder dbNamePh;
    private PlaceHolder hostNamePh;
    private PlaceHolder dbaUsernamePh;
    private PlaceHolder dbaPasswordPh;
    private JLabel databaseNameLabel;
    
    public ConnectionGUI(String title) {
        setTitle(title);
        isNewDatabase = "create new database".equalsIgnoreCase(title);
        URL iconURL = getClass().getResource("/Images/DeltekTip.png");
        if(iconURL != null) {
            ImageIcon icon = new ImageIcon(iconURL);
            setIconImage(icon.getImage());
        }
    }

    public JLabel getDatabaseNameLabel() {
        return databaseNameLabel;
    }

    public JComboBox getDatabaseType() {
        return databaseType;
    }

    public JTextField getHostName() {
        return hostName;
    }

    public JTextField getDatabaseName() {
        return databaseName;
    }

    public JTextField getDbaUsername() {
        return dbaUsername;
    }

    public JPasswordField getDbaPasswordField() {
        return dbaPasswordField;
    }

    public JLabel getDbaUsernameLabel() {
        return dbaUsernameLabel;
    }

    public JLabel getDbaPassWordLable() {
        return dbaPassWordLable;
    }



    public PlaceHolder getDbNamePh() {
        return dbNamePh;
    }

    public PlaceHolder getHostNamePh() {
        return hostNamePh;
    }

    public PlaceHolder getDbaUsernamePh() {
        return dbaUsernamePh;
    }
    
    public JPanel createConnectionPanel() {
        JPanel connectionPanel = new JPanel(null);

        String[] databaseTypeList = {"Oracle","MSSQL"};
        final int xAxis = 183;
        final int width = 200;
        final int height = 20;

        databaseType = new JComboBox(databaseTypeList);
        databaseType.setBounds(183,95,200,20);
        connectionPanel.add(databaseType);

        hostName = new JTextField();
        hostName.setBounds(xAxis,125,width,height);
        hostName.setToolTipText(databaseType.getSelectedIndex() == 0 ? Settings.InputFieldPlaceHolders.CONNECTION_URL_ORACLE.getValue() :
                Settings.InputFieldPlaceHolders.CONNECTION_URL_MSSQL.getValue());
        connectionPanel.add(hostName);

        databaseName = new JTextField();
        databaseName.setBounds(xAxis,155,width,height);
        databaseName.setToolTipText(Settings.InputFieldPlaceHolders.DATABASE_NAME.getValue());
        connectionPanel.add(databaseName);

        dbaUsername = new JTextField();
        dbaUsername.setBounds(xAxis,185,width,height);
        dbaUsername.setToolTipText(Settings.InputFieldPlaceHolders.DATABASE_USERNAME.getValue());
        connectionPanel.add(dbaUsername);

        dbaPasswordField = new JPasswordField();
        dbaPasswordField.setBounds(xAxis,215,width,height);
        dbaPasswordField.setToolTipText(Settings.InputFieldPlaceHolders.DATABASE_PASSWORD.getValue());
        connectionPanel.add(dbaPasswordField);

        testConnection = new JButton("Test Connection");
        testConnection.setBounds(30,250, 140, 30);
        connectionPanel.add(testConnection);


        testConnectionStatus = new JTextArea();
        testConnectionStatus.setBounds(xAxis, 245,width+50,300);
        testConnectionStatus.setBackground(connectionPanel.getBackground());
        testConnectionStatus.setLineWrap(true);
        testConnectionStatus.setWrapStyleWord(true);
        testConnectionStatus.setEditable(false);

        connectionPanel.add(testConnectionStatus);

        ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
        if(!Objects.isNull(connectionSettings)) {
            hostName.setText(connectionSettings.getConnectionUrl());
            dbaUsername.setText(connectionSettings.getUserName());
            dbaPasswordField.setText(connectionSettings.getPassword());
            if(!isNewDatabase) {
                databaseName.setText(connectionSettings.getDatabaseName());
            }
            if("oracle".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
                databaseType.setSelectedIndex(0);
            } else {
                databaseType.setSelectedIndex(1);
            }
        }

        testConnection.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                testConnectionStatus.setText("");
                try {

                    // Validate and sanitize input before creating connection
                    String sanitizedHostName = SqlSecurityUtil.validateAndSanitizeHostName(hostName.getText());
                    String sanitizedUsername = dbaUsername.getText().trim();
                    SqlSecurityUtil.validateUsername(sanitizedUsername);
                    String sanitizedPassword = String.valueOf(dbaPasswordField.getPassword());
                    SqlSecurityUtil.validatePassword(sanitizedPassword);
                    String sanitizedDatabaseName = SqlSecurityUtil.validateAndSanitizeDatabaseName(databaseName.getText());
                    String sanitizedDatabaseType = SqlSecurityUtil.validateDatabaseType(String.valueOf(databaseType.getSelectedItem()));
                    
                    ConnectionSettings connectionSettings = new ConnectionSettings(sanitizedHostName, sanitizedUsername,
                            sanitizedPassword, sanitizedDatabaseName, sanitizedDatabaseType);
                    if(isNewDatabase) {
                        connectionSettings.setDatabaseName(null);
                    }
                    Connection connection = DatabaseConnection.makeConnection(connectionSettings);
                    connection.close();
                    testConnectionStatus.setText("Connection Success");
                } catch (Exception ex) {
                    testConnectionStatus.setText(ex.getMessage());
                }
            }
        });

        databaseType.addItemListener(new ItemListener() {
            @Override
            public void itemStateChanged(ItemEvent e) {
                clearForm();
                if (databaseType.getSelectedIndex() == 0) {
                    hostName.setToolTipText(Settings.InputFieldPlaceHolders.CONNECTION_URL_ORACLE.getValue());
                } else {
                    hostName.setToolTipText(Settings.InputFieldPlaceHolders.CONNECTION_URL_MSSQL.getValue());
                }
            }
        });

        addLabels(connectionPanel);
        changeLabels();
        return connectionPanel;
    }

    public void clearForm() {
        hostName.setText("");
        dbaUsername.setText("");
        dbaPasswordField.setText("");
        databaseName.setText("");
        changeLabels();
    }

    private void changeLabels () {
        if(databaseType.getSelectedIndex() == 0) {
            databaseName.setEditable(isNewDatabase);
            databaseNameLabel.setEnabled(isNewDatabase);
            if(isNewDatabase) {
                databaseNameLabel.setText("Create Schema");
            } else {
                dbaUsernameLabel.setText("Schema Name/Username");
            }
            databaseName.setToolTipText(Settings.InputFieldPlaceHolders.SCHEMA_NAME.getValue());
        } else {
            databaseName.setEditable(true);
            if (isNewDatabase) {
                databaseNameLabel.setText("Create Database");
            } else {
                databaseNameLabel.setText("Database Name");
            }
            databaseName.setToolTipText(Settings.InputFieldPlaceHolders.DATABASE_NAME.getValue());
            dbaUsernameLabel.setText("Username");
            databaseNameLabel.setEnabled(true);
        }
    }

    public void addLabels(JPanel panel) {

        JLabel databaseTypeLabel = new JLabel("Database Type", SwingConstants.RIGHT);
        databaseTypeLabel.setBounds(20,90,150,30);
        panel.add(databaseTypeLabel);

        JLabel connectionUrlLabel = new JLabel("ConnectionUrl", SwingConstants.RIGHT);
        connectionUrlLabel.setBounds(20,120,150,30);
        panel.add(connectionUrlLabel);

        databaseNameLabel = new JLabel( "Database Name", SwingConstants.RIGHT);
        databaseNameLabel.setBounds(20,150, 150,30);
        panel.add(databaseNameLabel);

        dbaUsernameLabel = new JLabel(!isNewDatabase ? "Username" : "DBA Username", SwingConstants.RIGHT);
        dbaUsernameLabel.setBounds(20,180, 150,30);
        panel.add(dbaUsernameLabel);

        dbaPassWordLable = new JLabel(!isNewDatabase? "Password" : "DBA Password", SwingConstants.RIGHT);
        dbaPassWordLable.setBounds(20,210, 150,30);
        panel.add(dbaPassWordLable);
    }

    public void addPlaceholders() {
        /*dbNamePh = new PlaceHolder(databaseName, Settings.InputFieldPlaceHolders.DATABASE_NAME.getValue());
        
        dbaUsernamePh = new PlaceHolder(dbaUsername, !isNewDatabase ? 
                Settings.InputFieldPlaceHolders.USERNAME.getValue() : Settings.InputFieldPlaceHolders.DATABASE_USERNAME.getValue());
        
        dbaPasswordPh = new PlaceHolder(dbaPasswordField, !isNewDatabase ? 
                Settings.InputFieldPlaceHolders.PASSWORD.getValue() : Settings.InputFieldPlaceHolders.DATABASE_PASSWORD.getValue());
        */
        hostNamePh = new PlaceHolder(hostName,
                databaseType.getSelectedIndex() == 0 ? Settings.InputFieldPlaceHolders.CONNECTION_URL_ORACLE.getValue() :
                        Settings.InputFieldPlaceHolders.CONNECTION_URL_MSSQL.getValue());
    }

}
