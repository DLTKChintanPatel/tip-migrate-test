package com.tiptech.dbupdaterapplication;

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
    private JLabel dbaUsernameLabel;
    private JLabel dbaPassWordLable;
    private PlaceHolder dbNamePh;
    private PlaceHolder hostNamePh;
    private PlaceHolder dbaUsernamePh;
    private PlaceHolder dbaPasswordPh;
    
    public ConnectionGUI(String title) {
        setTitle(title);
        isNewDatabase = "create new database".equalsIgnoreCase(title);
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
        String[] labels = { "", "Database Type", "Connection Url", "Database Name"};

        String[] databaseTypeList = {"Oracle","MSSQL"};
        final int xAxis = 183;
        final int width = 200;
        final int height = 20;

        databaseType = new JComboBox(databaseTypeList);
        databaseType.setBounds(183,95,200,20);
        connectionPanel.add(databaseType);

        hostName = new JTextField();
        hostName.setBounds(xAxis,125,width,height);
        connectionPanel.add(hostName);

        databaseName = new JTextField();
        databaseName.setBounds(xAxis,155,width,height);
        connectionPanel.add(databaseName);

        dbaUsername = new JTextField();
        dbaUsername.setBounds(xAxis,185,width,height);
        connectionPanel.add(dbaUsername);

        dbaPasswordField = new JPasswordField();
        dbaPasswordField.setBounds(xAxis,215,width,height);
        dbaPasswordField.setEchoChar('●');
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

                    ConnectionSettings connectionSettings = new ConnectionSettings(hostName.getText(),dbaUsername.getText(),
                            String.valueOf(dbaPasswordField.getPassword()),databaseName.getText(), String.valueOf(databaseType.getSelectedItem()));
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
        
        // When database type changes the placeholder for connection URL changes
        databaseType.addItemListener(new ItemListener() {
            @Override
            public void itemStateChanged(ItemEvent e) {
                if (databaseType.getSelectedIndex() == 0) {
                    hostNamePh.setPlaceHolderText(Settings.InputFieldPlaceHolders.CONNECTION_URL_ORACLE.getValue());
                } else {
                    hostNamePh.setPlaceHolderText(Settings.InputFieldPlaceHolders.CONNECTION_URL_MSSQL.getValue());
                }
                if (hostName.getText().equals(Settings.InputFieldPlaceHolders.CONNECTION_URL_MSSQL.getValue())
                        || hostName.getText().equals(Settings.InputFieldPlaceHolders.CONNECTION_URL_ORACLE.getValue())) {
                    hostNamePh.updatePlaceHolderOnFocusLost(hostNamePh.getjTextField(), hostNamePh.getPlaceHolderText(), 0);
                }
            }
        });
        
        addLabels(connectionPanel,labels);
        addPlaceholders();
        return connectionPanel;
    }

    public void addLabels(JPanel panel, String[] labels) {
        int yAxis = 60;
        for(String label : labels) {
            JLabel jLabel = new JLabel(label, SwingConstants.RIGHT);
            jLabel.setBounds(20,yAxis, 150,30);
            panel.add(jLabel);
            yAxis += 30;
        }

        dbaUsernameLabel =  new JLabel(!isNewDatabase ? "Username":"DBA Username", SwingConstants.RIGHT);
        dbaUsernameLabel.setBounds(20,yAxis, 150,30);
        panel.add(dbaUsernameLabel);
        yAxis+=30;
        dbaPassWordLable =  new JLabel(!isNewDatabase? "Password" : "DBA Password", SwingConstants.RIGHT);
        dbaPassWordLable.setBounds(20,yAxis , 150,30);
        panel.add(dbaPassWordLable);
    }

    public void addPlaceholders() {
        dbNamePh = new PlaceHolder(databaseName, Settings.InputFieldPlaceHolders.DATABASE_NAME.getValue());
        
        dbaUsernamePh = new PlaceHolder(dbaUsername, !isNewDatabase ? 
                Settings.InputFieldPlaceHolders.USERNAME.getValue() : Settings.InputFieldPlaceHolders.DATABASE_USERNAME.getValue());
        
        dbaPasswordPh = new PlaceHolder(dbaPasswordField, !isNewDatabase ? 
                Settings.InputFieldPlaceHolders.PASSWORD.getValue() : Settings.InputFieldPlaceHolders.DATABASE_PASSWORD.getValue());
        
        hostNamePh = new PlaceHolder(hostName, 
                databaseType.getSelectedIndex() == 0 ? Settings.InputFieldPlaceHolders.CONNECTION_URL_ORACLE.getValue() :
                        Settings.InputFieldPlaceHolders.CONNECTION_URL_MSSQL.getValue());
    }
}
