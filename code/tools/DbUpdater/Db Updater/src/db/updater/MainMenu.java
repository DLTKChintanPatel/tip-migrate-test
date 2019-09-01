package db.updater;

import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JPanel;
import java.awt.FileDialog;
import java.awt.Font;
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

public class MainMenu extends JFrame {

    private JButton connectToDatabaseButton ;
    private JButton updateDatabaseButton;
    private JButton compareDatabaseButton;
    private JButton  applyLicenceButton;
    private JButton createNewDatabaseButton;
    private TextArea logs;
    private MainMenuActionListeners actionListeners;


    public MainMenu() {
        actionListeners = new MainMenuActionListeners(this);
        this.createGui();
    }

    public TextArea getLogs() {
        return logs;
    }

    private void createGui() {
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setVisible(true);
        setLayout(null);
        setResizable(false);
        setTitle("Db Updater");
        setSize(650, 600);
        JPanel panel = new JPanel(null);
        panel.setBounds(0,0,650,600);
        JPanel leftPanel = createLeftPanel();
        panel.add(leftPanel);
        JPanel  rightPanel = createRightPanel();
        panel.add(rightPanel);
        add(panel);
    }

    private JPanel createLeftPanel() {
        JPanel leftPanel = new JPanel(null);
        leftPanel.setBounds(0,0,450,620);

        connectToDatabaseButton = new JButton("TipQA Database Connection");
        connectToDatabaseButton.setFont(new Font("Arial",Font.PLAIN,10));
        connectToDatabaseButton.setBounds(5,10,180,40);
        connectToDatabaseButton.setActionCommand("connect");
        connectToDatabaseButton.addActionListener(actionListeners);
        leftPanel.add(connectToDatabaseButton);

        updateDatabaseButton = new JButton("Update to Version 10.12.12");
        updateDatabaseButton.setFont(new Font("Arial",Font.PLAIN,10));
        updateDatabaseButton.setBounds(270,10,180,40);
        updateDatabaseButton.setActionCommand("update");
        leftPanel.add(updateDatabaseButton);

        logs = new TextArea();
        logs.setBounds(5,60,445,560);
        logs.setEditable(false);
       // logs.setText("Some Logs that will appear here");
        leftPanel.add(logs);

        return leftPanel;
    }

    private JPanel createRightPanel() {
        JPanel rightPanel = new JPanel(null);
        rightPanel.setBounds(455,0,200,650);

        compareDatabaseButton = new JButton("Compare Database");
        compareDatabaseButton.setFont(new Font("Arial",Font.PLAIN,10));
        compareDatabaseButton.setBounds(15,70,150,35);
        rightPanel.add(compareDatabaseButton);

        applyLicenceButton = new JButton("Apply License");
        applyLicenceButton.setFont(new Font("Arial",Font.PLAIN,10));
        applyLicenceButton.setBounds(15,110,150,35);
        applyLicenceButton.setActionCommand("license");
        applyLicenceButton.addActionListener(actionListeners);
        rightPanel.add(applyLicenceButton);

        createNewDatabaseButton = new JButton("Create New Database");
        createNewDatabaseButton.setFont(new Font("Arial",Font.PLAIN,10));
        createNewDatabaseButton.setBounds(15,150,150,35);
        createNewDatabaseButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                new CreateNewDatabase(getLogs());
            }
        });
        rightPanel.add(createNewDatabaseButton);

        return rightPanel;
    }

//    public class LicenseEvent implements ActionListener{
//        MainMenu menu;
//        public LicenseEvent(MainMenu parent) {
//            this.menu = parent;
//        }
//
//        @Override
//        public void actionPerformed(ActionEvent e) {
//
//        }
//    }
}

