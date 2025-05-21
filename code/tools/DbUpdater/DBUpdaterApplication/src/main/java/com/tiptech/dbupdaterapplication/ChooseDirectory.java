package com.tiptech.dbupdaterapplication;

import javax.swing.JFrame;
import javax.swing.JProgressBar;
import javax.swing.JTextField;
import java.io.File;
import java.io.IOException;


public class ChooseDirectory extends JFrame {
    private JTextField extractText;
    static JProgressBar progressBar;
    
    ChooseDirectory that;

    public ChooseDirectory() throws IOException {
        
        that = this;

        String directory = "";//ettings.directory;//Utils.getDirectory();
        if(directory.isEmpty()) {
            directory = Settings.directory + File.separator + Settings.defaultTipQAWarExtractedFolder;
        } else {
            //directory is saved by user then it is
            Settings.isManualInstall = true;
        }
        /*if (!checkDirectory(directory)) {
            setDefaultCloseOperation(EXIT_ON_CLOSE);
            setVisible(true);
            setLayout(null);
            setResizable(false);
            setSize(400,150);
            setTitle("Db Updater");
            setLocationRelativeTo(null);
            URL iconURL = getClass().getResource("/Images/DeltekTip.png");
            if(iconURL != null) {
                ImageIcon icon = new ImageIcon(iconURL);
                setIconImage(icon.getImage());
            }

            setLayout(null);
            extractText = new JTextField("Extracting TipQAWeb.war");
            extractText.setBorder(javax.swing.BorderFactory.createEmptyBorder());
            extractText.setBounds(40,20,320,20);
            extractText.setEditable(false);
            extractText.setHorizontalAlignment(JTextField.CENTER);
            progressBar = new JProgressBar(0, 100);
            progressBar.setValue(0);
            progressBar.setBounds(40, 60, 320, 25);
            progressBar.setIndeterminate(true);
            progressBar.setVisible(true);
            add(progressBar);
            add(extractText);
            repaint();
            directory = extractWarFile();
            if ( !directory.isEmpty() ) {
                saveSettings(directory);
            }
        } */
        Settings.directory = directory;
        this.dispose();
        new MainMenu();
    }


    private String extractWarFile() throws IOException {
        String tipQAWarLocation = Settings.currentDirectory + File.separator + Settings.tipQAWar;

        String destDir = Settings.currentDirectory + File.separator + Settings.defaultTipQAWarExtractedFolder;
        return Utils.extractWarFile(tipQAWarLocation, destDir) ? destDir : "";
    }

    private void saveSettings(String directory) {
        Utils.saveDirectory(directory);
    }

    private boolean checkDirectory(String directory) {

            String dbScripts = directory
                        +File.separator
                        +"WEB-INF"
                        +File.separator
                        +"database_scripts";

                File dbUpdaterFolder = new File(dbScripts);
                if(!dbUpdaterFolder.exists()) {
                    return false;
                }
                return true;
        }
}
