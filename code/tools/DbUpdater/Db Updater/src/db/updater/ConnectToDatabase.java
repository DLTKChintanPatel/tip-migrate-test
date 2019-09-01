package db.updater;

import netscape.javascript.JSObject;

import javax.swing.*;
import java.awt.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class ConnectToDatabase extends ConnectionGUI {

    public JButton saveButton;
    public JButton cancelButton;

    public ConnectToDatabase() {
        super("Connect To Database");
        createGUI();
    }

    private void createGUI() {
        JPanel connectionPanel = createConnectionPanel(false);
        connectionPanel.setBounds(5,1,485,430);

        saveButton = new JButton("Save");
        cancelButton = new JButton("Cancel Button");

        saveButton.setBounds(120,435,90,30);
        saveButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                //DatabaseConnection.saveConnection(getHostName().getText(), getDbaUsername().getText(), String.valueOf(getDbaPasswordField().getPassword()));
                ConnectionSettings connectionSettings = new ConnectionSettings(getHostName().getText(),getDbaUsername().getText(),
                        String.valueOf(getDbaPasswordField().getPassword()),getDatabaseName().getText(), String.valueOf(getDatabaseType().getSelectedItem()));
                DatabaseConnection.saveConnection(connectionSettings);
            }
        });

        add(saveButton);

        add(connectionPanel);
        setSize(Settings.WINDOW_WIDTH,Settings.WINDOW_HEIGHT);
        setLayout(null);
        setVisible(true);
        setResizable(false);
    }
}
