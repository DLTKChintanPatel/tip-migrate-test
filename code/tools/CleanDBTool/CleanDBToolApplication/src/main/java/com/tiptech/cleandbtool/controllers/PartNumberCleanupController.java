package com.tiptech.cleandbtool.controllers;

import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.dto.ItemMaster;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.interfaces.CommonTaskIF;
import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import com.tiptech.cleandbtool.services.ItemMasterService;
import com.tiptech.cleandbtool.services.ProcessService;
import com.tiptech.cleandbtool.utils.Log;
import com.tiptech.cleandbtool.utils.Utils;
import com.tiptech.cleandbtool.views.uielements.CurrentActionLabel;
import com.tiptech.cleandbtool.views.uielements.CurrentActionTextField;
import com.tiptech.cleandbtool.views.uielements.DetailedLogButton;
import com.tiptech.cleandbtool.views.uielements.DirectoryTextBox;
import com.tiptech.cleandbtool.views.uielements.FileChooserButton;
import com.tiptech.cleandbtool.views.uielements.InfoIconButton;
import com.tiptech.cleandbtool.views.uielements.MainMenuBar;
import com.tiptech.cleandbtool.views.uielements.ProcessPaneForPartNumCleanup;
import com.tiptech.cleandbtool.views.uielements.ProgressStackPane;
import com.tiptech.cleandbtool.views.uielements.RingProgressIndicator;
import com.tiptech.cleandbtool.views.uielements.StartProcessButton;
import com.tiptech.cleandbtool.views.uielements.TotalPartNumberLabel;
import javafx.application.Platform;
import javafx.concurrent.Task;
import javafx.scene.Scene;
import javafx.scene.control.Alert;
import javafx.scene.control.Button;
import javafx.scene.control.Label;
import javafx.scene.control.Menu;
import javafx.scene.control.MenuBar;
import javafx.scene.control.MenuItem;
import javafx.scene.control.TabPane;
import javafx.scene.control.TextField;
import javafx.scene.image.Image;
import javafx.scene.input.DragEvent;
import javafx.scene.input.Dragboard;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.StackPane;
import javafx.stage.FileChooser;
import javafx.stage.Stage;

import java.io.File;
import java.util.List;

import static java.util.Objects.isNull;

public class PartNumberCleanupController implements CommonTaskIF {
    MenuBar aboutMenuBar;
    Menu dbMenu;
    Menu aboutMenu;
    MenuItem editConnectionMenuItem;
    Button fileChooser;
    TextField directoryTxtBox;
    StackPane progressStackPane;
    TextField currentAction;
    Button detailedLogButton;
    Label currentActionLabel;
    AnchorPane pnCleanupMainAnchorPane;
    Label totalPartNumberLabel;
    Button startProcessButton;
    Label aboutMenuLabel;
    TabPane headerTabPane;
    InfoIconButton infoIconButton;


    ConnectToDatabaseService connectToDatabaseService;
    ConnectionSettings currentConnectionSettings;

    double scaleValue = Settings.SCALE_VALUE;
    LogDetailsController logDetailsController;
    AboutWindowController aboutWindowController;
    ConnectToDatabaseController connectToDatabaseController;
    int totalPartNumber;
    StringBuilder detailedLogScreenText;

    Task<Void> logTask;

    public AnchorPane getPartNumberCleanupTabView() {
        AnchorPane pnAnchorPane = new AnchorPane();
        pnAnchorPane.setStyle("-fx-background-color: WHITE");

        fileChooser = new FileChooserButton(scaleValue, Enums.TAB_NAME.PART_NUMBER_CLEANUP.getValue());
        directoryTxtBox = new DirectoryTextBox(scaleValue, Enums.TAB_NAME.PART_NUMBER_CLEANUP.getValue());
        infoIconButton = new InfoIconButton(scaleValue, Enums.TAB_NAME.PART_NUMBER_CLEANUP.getValue());
        fileChooser.setOnAction(event -> chooseTipDirectory());
        directoryTxtBox.setOnDragDropped(event -> droppedFiles(event));

        ProcessPaneForPartNumCleanup processPane = new ProcessPaneForPartNumCleanup(scaleValue);
        initializeChildNodesOfProcessPane(processPane);
        pnAnchorPane.getChildren().addAll(fileChooser, directoryTxtBox, infoIconButton, processPane);
        return pnAnchorPane;
    }

    private void initializeChildNodesOfProcessPane(ProcessPaneForPartNumCleanup processPane) {
        totalPartNumberLabel = processPane.getTotalPartNumberLabel();
        progressStackPane = processPane.getProgressStackPane();
        currentAction = processPane.getCurrentAction();
        currentActionLabel = processPane.getCurrentActionLabel();
        startProcessButton = processPane.getStartProcessButton();
        detailedLogButton = processPane.getDetailedLogButton();
        startProcessButton.setOnAction(event -> startProcessClicked());
        detailedLogButton.setOnAction(event -> detailedLogButtonClicked());
    }

    public void chooseTipDirectory() {
        Stage stage = (Stage) fileChooser.getScene().getWindow();
//        FileChooser.ExtensionFilter extFilter = new FileChooser.ExtensionFilter("INI file", "*.ini");
        FileChooser fc = new FileChooser();
//        fc.getExtensionFilters().add(extFilter);
        File selectedFile = fc.showOpenDialog(stage);
        if (!isNull(selectedFile)) {
            reinitPropertiesBasedOnSelectedFile(selectedFile);
        }
    }

    public void droppedFiles(DragEvent event) {
        final Dragboard db = event.getDragboard();
        if (db.hasFiles()) {
            File selectedFile = db.getFiles().get(0);
            if (!isNull(selectedFile)) {
                reinitPropertiesBasedOnSelectedFile(selectedFile);
            }
        }
    }

    public void startProcessClicked() {
        if (isNull(connectToDatabaseService.checkConnection())) {
            Stage stage = (Stage) fileChooser.getScene().getWindow();
            Alert alert = new Alert(Alert.AlertType.ERROR);
            alert.setTitle("Connection Error");
            alert.setHeaderText(null);
            alert.setGraphic(null);
            alert.initOwner(stage);
            alert.setContentText("No Valid Database Connection Found.");
            alert.show();
            return;
        }
        currentActionLabel.setDisable(false);
        currentAction.setDisable(false);
        detailedLogButton.setDisable(false);
        startProcessButton.setDisable(true);
        fileChooser.setDisable(true);
        MainWindowController.mainMenuBar.setDisable(true);
        if (progressStackPane.getChildren().size() > 0) {
            progressStackPane.getChildren().clear();
        }
        RingProgressIndicator ringProgressIndicator = new RingProgressIndicator();
        ringProgressIndicator.setMinSize(300, 300);
        ringProgressIndicator.setTotal(totalPartNumber);
        progressStackPane.getChildren().add(ringProgressIndicator);
//        ProcessService processService = new ProcessService(ringProgressIndicator, this);
        ProcessService processService = new ProcessService(ringProgressIndicator, this);
        processService.startProcess();
        startLogThread();
    }

    public void detailedLogButtonClicked() {
        logDetailsController.start();
    }

    public AnchorPane initialize() {
        pnCleanupMainAnchorPane = getPartNumberCleanupTabView();
        totalPartNumberLabel.setVisible(false);
        currentActionLabel.setDisable(true);
        currentAction.setDisable(true);
        detailedLogButton.setDisable(true);
        startProcessButton.setDisable(true);
        connectToDatabaseService = new ConnectToDatabaseService();
//        mainMenuBar = new MainMenuBar(scaleValue);
        String directory = Utils.getDirectoryForPNCleanupTab();
        if(!directory.isEmpty()) {
            Settings.directory = directory;
            directoryTxtBox.setText(directory);
            ItemMasterService itemMasterService = new ItemMasterService();
            List<ItemMaster> itemMasters  = itemMasterService.loadPartNumbers(directory);
            totalPartNumber = itemMasters.size();
            totalPartNumberLabel.setText("Total Part Number: " + totalPartNumber);
            totalPartNumberLabel.setVisible(true);
            detailedLogButton.setDisable(false);
            startProcessButton.setDisable(false);
        }

        LogDetailForPartNumberCleanup.logForPNCleanupController = this;
        initializeLogWindow();
        detailedLogScreenText = new StringBuilder();

        this.currentConnectionSettings = connectToDatabaseService.checkConnection();
        if (!isNull(this.currentConnectionSettings)) {
            LogDetailForPartNumberCleanup.appendLineBreak();
            LogDetailForPartNumberCleanup.appendLog("Connected to Database: " + currentConnectionSettings.getDatabaseName());
        }
        return pnCleanupMainAnchorPane;
    }

    public void updateBeforeProcess(String partNumber, String businessUnit, String module) {
        String text = "Processing Part Number: " + partNumber + " and Business Unit: "+ businessUnit + " for Module: " + module;
        Platform.runLater(() -> currentAction.setText(text));
        LogDetailForPartNumberCleanup.appendLog(text);
    }

    public void updateAfterProcess(boolean isCompleted, String moduleName, String elapsedTime) {
        String text = "Process for Module: " + moduleName;
        text += isCompleted ? "... Completed." : "... Failed";
        text += "\n  " + elapsedTime;
        LogDetailForPartNumberCleanup.appendLog(text);
    }

    public void updateDetailsLogScreen(String logText) {
        detailedLogScreenText.append(logText);
    }

    public void processFinished() {
        startProcessButton.setDisable(false);
        fileChooser.setDisable(false);
        MainWindowController.mainMenuBar.setDisable(false);
        String text = "Process Finished!";
        Platform.runLater(() -> currentAction.setText(text));
        LogDetailForPartNumberCleanup.appendLog(text);
        LogDetailForPartNumberCleanup.appendLineBreak();
        //For making sure all the log is written in the detailed log screen.
        try {
            Thread.sleep(100);
            logTask = null;
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }

    private void initializeLogWindow() {
        logDetailsController = new LogDetailsController(Enums.TAB_NAME.PART_NUMBER_CLEANUP.getValue());
    }

    private void startLogThread() {
        logTask = new Task<Void>() {
            @Override
            protected Void call() throws Exception {
                while (true) {
                    Thread.sleep(100);
                    if (detailedLogScreenText.length() > 0) {
                        Platform.runLater(() -> {
                            logDetailsController.populateLog(detailedLogScreenText.toString() + "\n");
                            detailedLogScreenText.setLength(0);
                        });
                    }
                }
            }
        };
        new Thread(logTask).start();
    }

    private void reinitPropertiesBasedOnSelectedFile(File selectedFile) {
        startProcessButton.setDisable(false);
        detailedLogButton.setDisable(false);
        directoryTxtBox.setText(selectedFile.getAbsolutePath());
        Utils.saveDirectoryForPNCleanupTab(selectedFile.getAbsolutePath());
        ItemMasterService itemMasterService = new ItemMasterService();
        List<ItemMaster> itemMasters = itemMasterService.loadPartNumbers(selectedFile.getAbsolutePath());
        totalPartNumber = itemMasters.size();
        totalPartNumberLabel.setText("Total Part Number: " + totalPartNumber);
        totalPartNumberLabel.setVisible(true);
    }
}
