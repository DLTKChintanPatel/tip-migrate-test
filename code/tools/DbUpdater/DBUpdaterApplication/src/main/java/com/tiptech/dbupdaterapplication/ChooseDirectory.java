package com.tiptech.dbupdaterapplication;

import javax.swing.ImageIcon;
import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JOptionPane;
import javax.swing.JTextField;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.io.File;
import java.net.URL;


public class ChooseDirectory extends JFrame {
    private JTextField directory;
    private EventListener eventListener;
    
    ChooseDirectory that;

    public ChooseDirectory() {
        
        that=this;

        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setVisible(true);
        setLayout(null);
        setResizable(false);
        setSize(400,120);
        setTitle("Db Updater");
        URL iconURL = getClass().getResource("/Images/TIPQA.png");
        if(iconURL != null) {
            ImageIcon icon = new ImageIcon(iconURL);
            setIconImage(icon.getImage());
        }

        eventListener = new EventListener(this);
        setLayout(null);
        setTitle("Chose TIPQA Directory");
        directory = new JTextField("Set Project Directory");
        directory.setBounds(40,20,300,20);
        directory.setEditable(false);
        JButton chooseButton = new JButton("Choose");
        chooseButton.addActionListener(eventListener);
        chooseButton.setActionCommand("choose");
        chooseButton.setBounds(80,50,100,30);

        JButton saveButton = new JButton("Save");
        saveButton.setBounds(200,50,100,30);
        saveButton.setActionCommand("save");
        saveButton.addActionListener(eventListener);
        add(saveButton);

        add(chooseButton);
        add(directory);
        repaint();
    }

    public JTextField getDirectory() {
        return directory;
    }

    class EventListener implements ActionListener {
        public  ChooseDirectory chooseDirectory;
        public EventListener(ChooseDirectory chooseDirectory) {
            this.chooseDirectory = chooseDirectory;
        }

        @Override
        public void actionPerformed(ActionEvent e) {
            switch (e.getActionCommand().toLowerCase()) {
                case "choose":
                    getDirectory();
                    break;
                case "save":
                    saveSettings();
                    break;
                 default:
                     break;

            }
        }

        private void getDirectory() {
            String directory = Utils.selectDirectory(null);
            
            String dbScripts = directory
                        +File.separator
                        +"WEB-INF"
                        +File.separator
                        +"database_scripts";
                
                File dbUpdaterFolder = new File(dbScripts);
                if(!dbUpdaterFolder.exists()) {
                   System.out.println(dbScripts);
                   
                   //@TODO Show an error
                   chooseDirectory.getDirectory().setText("");
                   JOptionPane.showMessageDialog(that,
                                "Please select a valid application directory.",
                                "Error",
                                JOptionPane.ERROR_MESSAGE);
                }
                else{
                    chooseDirectory.getDirectory().setText(directory);
                }
        }

        private void saveSettings() {
            if(chooseDirectory.getDirectory().getText().equalsIgnoreCase("Set Project Directory")) {
                JOptionPane.showMessageDialog(chooseDirectory,
                        "Please Enter TipQA Directory",
                        "Warning",
                        JOptionPane.WARNING_MESSAGE);
                return;
            }
            Utils.saveDirectory(chooseDirectory.getDirectory().getText());
            chooseDirectory.dispose();
            new MainMenu();
        }
    }
}
