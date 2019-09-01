package db.updater;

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
import java.sql.Connection;
import java.util.Objects;

public class ConnectionGUI extends JFrame {
    private JComboBox databaseType;
    private JTextField connectionName;
    private JTextField hostName;
    private JTextField databaseName;
    private JTextField dbaUsername;
    private JPasswordField dbaPasswordField;
    private JButton testConnection;
    private JTextArea testConnectionStatus;
    private Boolean isNewDatabase;

    public ConnectionGUI(String title) {
        setTitle(title);
        isNewDatabase = "create new database".equalsIgnoreCase(title);
    }

    public JComboBox getDatabaseType() {
        return databaseType;
    }

    public JTextField getConnectionName() {
        return connectionName;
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

    public JButton getTestConnection() {
        return testConnection;
    }

    public JTextArea getTestConnectionStatus() {
        return testConnectionStatus;
    }



    public JPanel createConnectionPanel(Boolean connectionNameFieldActive) {
        JPanel connectionPanel = new JPanel(null);
        String[] labels = { "Connection Name", "Database Type", "Host Name", "Database Name", "DBA Username", "DBA Password" };

        String[] databaseTypeList = {"Oracle","MsSql"};
        final int xAxis = 183;
        final int width = 200;
        final int height = 20;

        if(connectionNameFieldActive) {
            connectionName = new JTextField();
            connectionName.setBounds(xAxis, 65, width, height);
            connectionPanel.add(connectionName);
        } else {
            labels[0] = "";
        }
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
            databaseName.setText(connectionSettings.getDatabaseName());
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
//                    Boolean status = DatabaseConnection.testConnection(String.valueOf(databaseType.getSelectedItem()), hostName.getText(), dbaUsername.getText(),
//                            String.valueOf(dbaPasswordField.getPassword()));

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

        addLabels(connectionPanel,labels);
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
    }

}
