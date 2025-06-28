package com.tiptech.dbupdaterapplication;


import javax.swing.JButton;
import javax.swing.JOptionPane;
import javax.swing.JPanel;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class ConnectToDatabase extends ConnectionGUI {

    public JButton saveButton;
    public JButton cancelButton;
    private MainMenu mainMenu;

    public ConnectToDatabase(MainMenu mainMenu) {
        super("Connect To Database");
        createGUI();
        this.mainMenu = mainMenu;
    }

    private void createGUI() {
        JPanel connectionPanel = createConnectionPanel();
        connectionPanel.setBounds(5,1,485,430);

        saveButton = new JButton("Save");
        cancelButton = new JButton("Cancel");
        cancelButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                dispose();
            }
        });

        cancelButton.setBounds(250,435,100,30);
        saveButton.setBounds(120,435,100,30);
        saveButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                int input = JOptionPane.showConfirmDialog(null,
                        "Resetting the Database Connection will disconnect any active users. Do you wish to continue ?",
                        "Warning!", JOptionPane.OK_CANCEL_OPTION);

                if(input ==  0) {
                    ConnectionSettings connectionSettings = new ConnectionSettings(getHostName().getText(), getDbaUsername().getText(),
                            String.valueOf(getDbaPasswordField().getPassword()), getDatabaseName().getText(), String.valueOf(getDatabaseType().getSelectedItem()));
                    try {
                        DatabaseConnection.saveConnection(connectionSettings);
                        boolean isConnected = mainMenu.checkConnection();
                        dispose();
                        if(isConnected){
                            mainMenu.checkVersion(true, false);
                            Log.appendLog("Successfully connected to database.\n");
                            Log.appendLineBreak();
                        }

                    } catch (Exception ex) {
                        System.out.println(ex.getMessage());
                        Log.appendLog("Error occurred while saving connection.", ex);
                        return;
                    }
                }
            }
        });

        add(saveButton);
        add(cancelButton);

        add(connectionPanel);
        setSize(Settings.WINDOW_WIDTH,Settings.WINDOW_HEIGHT);
        setLocationRelativeTo(null);
        setLayout(null);
        setVisible(true);
        setResizable(false);
    }

    //private class connectDatabaseActionListene
}
