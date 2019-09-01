package db.updater;

import javax.swing.JButton;
import javax.swing.JCheckBox;
import javax.swing.JComboBox;
import javax.swing.JPanel;
import javax.swing.JPasswordField;
import javax.swing.JTabbedPane;
import javax.swing.JTextArea;
import javax.swing.JTextField;
import java.awt.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;


public class CreateNewDatabase extends ConnectionGUI {
    private JTabbedPane tabs;
    private JButton helpButton;
    private JButton backButton;
    private JButton nextButton;
    private JButton finishButton;
    private JButton cancelButton;
    private JComboBox schemaType;
    private JCheckBox saveConnectionCheckBox;
    private JCheckBox newUserCheckBox;
    private JTextField usernameTextField;
    private JPasswordField passwordField;
    private TextArea logs;
   // private CreateDatabaseActionListeners createDatabaseActionListeners;
    private JTextArea summaryTextArea;

    public CreateNewDatabase(TextArea logs) {
        super("Create New Database");
        this.logs = logs;
        this.createGui();
    }

    public JTabbedPane getTabs() {
        return tabs;
    }

    public JButton getBackButton() {
        return backButton;
    }

    public JButton getNextButton() {
        return nextButton;
    }

    public JButton getFinishButton() {
        return finishButton;
    }

    public JTextArea getSummaryTextArea() {
        return summaryTextArea;
    }

    public TextArea getLogs() {
        return logs;
    }

    public JComboBox getSchemaType() {
        return schemaType;
    }

    public JCheckBox getSaveConnectionCheckBox() {
        return saveConnectionCheckBox;
    }

    public JCheckBox getNewUserCheckBox() {
        return newUserCheckBox;
    }

    public JTextField getUsernameTextField() {
        return usernameTextField;
    }

    public JPasswordField getPasswordField() {
        return passwordField;
    }

    private void createGui() {
        CreateDatabaseActionListeners createDatabaseActionListeners = new CreateDatabaseActionListeners(this);

        JPanel connectionTab = createConnectionPanel(true);
        JPanel databaseOptionsTab = createDatabaseOptionsPanel();
        JPanel summaryTab = createSummaryPanel();
        tabs = new JTabbedPane();
        tabs.setBounds(5,1,485,430);
        tabs.add("Connection",connectionTab);
        tabs.add("Database Option",databaseOptionsTab);
        tabs.add("Summary",summaryTab);
        tabs.setEnabledAt(1,false);
        tabs.setEnabledAt(2,false);

        helpButton = new JButton("Help");
        helpButton.setBounds(5, 435, 90, 30);
        add(helpButton);

        backButton = new JButton("< Back");
        backButton.setBounds(120,435,90,30);
        backButton.setEnabled(false);
        backButton.setActionCommand("back");
        backButton.addActionListener(createDatabaseActionListeners);
        add(backButton);

        nextButton = new JButton("Next >");
        nextButton.setBounds(215,435,90,30);
        nextButton.setActionCommand("next");
        nextButton.addActionListener(createDatabaseActionListeners);
        add(nextButton);

        finishButton = new JButton("Finish >>");
        finishButton.setBounds(310,435,90,30);
        finishButton.setEnabled(false);
        finishButton.setActionCommand("finish");
        finishButton.addActionListener(createDatabaseActionListeners);
        add(finishButton);

        cancelButton = new JButton("Cancel");
        cancelButton.setBounds(405,435,85,30);
        cancelButton.setActionCommand("cancel");
        cancelButton.addActionListener(createDatabaseActionListeners);

        add(cancelButton);

        add(tabs);

        setSize(Settings.WINDOW_WIDTH,Settings.WINDOW_HEIGHT);
        setLayout(null);
        setVisible(true);
        setResizable(false);
    }

    private JPanel createDatabaseOptionsPanel() {
        JPanel optionsPanel = new JPanel(null);

//        JLabel schemaTypeLabel = new JLabel("Schema Type", SwingConstants.RIGHT);
//        schemaTypeLabel.setBounds(20,60,150,30);
//        optionsPanel.add(schemaTypeLabel);

        String  [] labels = {"Schema Type", "Save Connection","New Database User","Username", "Password"};
        addLabels(optionsPanel, labels);

        String [] schemaTypeList = {"Default", "Demo", "Archives"};
        schemaType = new JComboBox(schemaTypeList);
        schemaType.setBounds(183,65,200,20);
        optionsPanel.add(schemaType);



//        JLabel saveConnectionLabel = new JLabel("Save Connection", SwingConstants.RIGHT);
//        saveConnectionLabel.setBounds(20,90,150,30);
//        optionsPanel.add(saveConnectionLabel);

        saveConnectionCheckBox = new JCheckBox();
        saveConnectionCheckBox.setBounds(180,90, 150,30);
        optionsPanel.add(saveConnectionCheckBox);

//        JLabel newDatabaseUserLabel = new JLabel("New Database User", SwingConstants.RIGHT);
//        newDatabaseUserLabel.setBounds(20,120,150,30);
//        optionsPanel.add(newDatabaseUserLabel);

        newUserCheckBox = new JCheckBox();
        newUserCheckBox.setBounds(180,120,150,30);
        optionsPanel.add(newUserCheckBox);

//        JLabel usernameLabel = new JLabel("Username",SwingConstants.RIGHT);
//        usernameLabel.setBounds(20,150,150,30);
//        optionsPanel.add(usernameLabel);

        usernameTextField =  new JTextField();
        usernameTextField.setBounds(183,155,200,20);
        optionsPanel.add(usernameTextField);

//        JLabel passwordLabel = new JLabel("Password", SwingConstants.RIGHT);
//        passwordLabel.setBounds(20,180,150,30);
//        optionsPanel.add(passwordLabel);

        passwordField = new JPasswordField();
        passwordField.setBounds(183,185,200,20);
        optionsPanel.add(passwordField);

        return optionsPanel;
    }

    private JPanel createSummaryPanel() {
        JPanel summaryPanel = new JPanel(null);
        summaryTextArea = new JTextArea(20,20);
        summaryTextArea.setBounds(2,2,480,425);
//        summaryTextArea.setText("A new TipQA Default Database Will be create by User XXX XXX XXX"); // @TOOD remove this line
        summaryTextArea.setLineWrap(true);
        summaryTextArea.setWrapStyleWord(true);
        summaryTextArea.setEditable(false);
        summaryPanel.add(summaryTextArea);
        return  summaryPanel;
    }
}
