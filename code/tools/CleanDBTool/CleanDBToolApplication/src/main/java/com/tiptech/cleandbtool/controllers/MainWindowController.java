package com.tiptech.cleandbtool.controllers;


import java.io.File;
import java.util.List;

import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.dto.ItemMaster;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import com.tiptech.cleandbtool.services.ItemMasterService;
import com.tiptech.cleandbtool.services.ProcessService;
import com.tiptech.cleandbtool.utils.Log;
import com.tiptech.cleandbtool.utils.Utils;
import com.tiptech.cleandbtool.views.uielements.*;
import javafx.application.Platform;
import javafx.concurrent.Task;
import javafx.geometry.Pos;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.image.Image;
import javafx.scene.input.DragEvent;
import javafx.scene.input.Dragboard;
import javafx.scene.input.TransferMode;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.StackPane;
import javafx.stage.FileChooser;
import javafx.stage.Stage;

import static java.util.Objects.isNull;

public class MainWindowController{

    public static MenuBar mainMenuBar;
    MenuBar aboutMenuBar;
    Menu dbMenu;
    Menu aboutMenu;
    MenuItem editConnectionMenuItem;
    Button fileChooser;
    TextField direcotryTxtBox;
    StackPane progressStackPane;
    TextField currentAction;
    Button detailedLogButton;
    Label currentActionLabel;
    AnchorPane mainAnchorPane;
    Label totalPartNumberLabel;
    Button startProcessButton;
    AnchorPane processPane;
    Label aboutMenuLabel;
    TabPane headerTabPane;

    ConnectToDatabaseService connectToDatabaseService;
    ConnectionSettings currentConnectionSettings;

    double scaleValue = 0.8;
    LogDetailsController logDetailsController;
    AboutWindowController aboutWindowController;
    ConnectToDatabaseController connectToDatabaseController;
    int totalPartNumber;
    StringBuilder detailedLogScreenText;

    Task<Void> logTask;

    public void initUiElements() {
        this.scaleValue = Settings.SCALE_VALUE;
        mainAnchorPane = new AnchorPane();
        mainAnchorPane.setMaxSize(Settings.WINDOW_WIDTH*scaleValue, Settings.WINDOW_HEIGHT*scaleValue);
        mainAnchorPane.setMinSize(Settings.WINDOW_WIDTH*scaleValue, Settings.WINDOW_HEIGHT*scaleValue);
        mainAnchorPane.setStyle("-fx-background-color: WHITE");

        mainMenuBar = new MainMenuBar(scaleValue);
        aboutMenuBar = new AboutMenuBar(scaleValue);
        headerTabPane = new HeaderTabPane(mainAnchorPane.getMaxWidth(), scaleValue);

        mainAnchorPane.getChildren().addAll(mainMenuBar, aboutMenuBar, headerTabPane);
    }

//    public void editConnectionClicked() {
//        connectToDatabaseController.start();
//    }
//
//    public void chooseTipDirectory() {
//        Stage stage = (Stage) fileChooser.getScene().getWindow();
//        FileChooser fc = new FileChooser();
//        File selectedFile = fc.showOpenDialog(stage);
//        if (!isNull(selectedFile)) {
//            startProcessButton.setDisable(false);
//            detailedLogButton.setDisable(false);
//            direcotryTxtBox.setText(selectedFile.getAbsolutePath());
//            Utils.saveDirectory(selectedFile.getAbsolutePath());
//            ItemMasterService itemMasterService = new ItemMasterService();
//            List<ItemMaster> itemMasters = itemMasterService.loadPartNumbers(selectedFile.getAbsolutePath());
//            totalPartNumber = itemMasters.size();
//            totalPartNumberLabel.setText("Total Part Number: " + totalPartNumber);
//            totalPartNumberLabel.setVisible(true);
//        }
//    }

//    public void startProcessClicked() {
//        if (isNull(connectToDatabaseService.checkConnection())) {
//            Stage stage = (Stage) fileChooser.getScene().getWindow();
//            Alert alert = new Alert(Alert.AlertType.ERROR);
//            alert.setTitle("Connection Error");
//            alert.setHeaderText(null);
//            alert.setGraphic(null);
//            alert.initOwner(stage);
//            alert.setContentText("No Valid Database Connection Found.");
//            alert.show();
//            return;
//        }
//        currentActionLabel.setDisable(false);
//        currentAction.setDisable(false);
//        detailedLogButton.setDisable(false);
//        startProcessButton.setDisable(true);
//        fileChooser.setDisable(true);
//        mainMenuBar.setDisable(true);
//        if (progressStackPane.getChildren().size() > 0) {
//            progressStackPane.getChildren().clear();
//        }
//        RingProgressIndicator ringProgressIndicator = new RingProgressIndicator();
//        ringProgressIndicator.setMinSize(300, 300);
//        ringProgressIndicator.setTotal(totalPartNumber);
//        progressStackPane.getChildren().add(ringProgressIndicator);
//        ProcessService processService = new ProcessService(ringProgressIndicator, this);
//        processService.startProcess();
//        startLogThread();
//    }

//    public void detailedLogButtonClicked() {
//        logDetailsController.start();
//    }

    public void initialize() {
        initUiElements();
//        totalPartNumberLabel.setVisible(false);
//        currentActionLabel.setDisable(true);
//        currentAction.setDisable(true);
//        detailedLogButton.setDisable(true);
//        startProcessButton.setDisable(true);
//        connectToDatabaseService = new ConnectToDatabaseService();
//        String directory = Utils.getDirectory();
//        directory = "";
//        if(!directory.isEmpty()) {
//            Settings.directory = directory;
//            direcotryTxtBox.setText(directory);
//            ItemMasterService itemMasterService = new ItemMasterService();
//            List<ItemMaster> itemMasters  = itemMasterService.loadPartNumbers(directory);
//            totalPartNumber = itemMasters.size();
//            totalPartNumberLabel.setText("Total Part Number: " + totalPartNumber);
//            totalPartNumberLabel.setVisible(true);
//            detailedLogButton.setDisable(false);
//            startProcessButton.setDisable(false);
//        }
//
////        Log.mainWindowController = this;
////        initializeLogWindow();
////        initializeAboutWindow();
//        detailedLogScreenText = new StringBuilder();
//
//        this.currentConnectionSettings = connectToDatabaseService.checkConnection();
//        if (!isNull(this.currentConnectionSettings)) {
//            Log.appendLineBreak();
//            Log.appendLog("Connected to Database: " + currentConnectionSettings.getDatabaseName());
//        }
    }

    public void start(Stage primaryStage) throws Exception {

        initialize();
        Scene scene = new Scene(mainAnchorPane);
        primaryStage.setScene(scene);
        Image icon = new Image("/images/TIPQA.png");
        primaryStage.getIcons().add(icon);
        primaryStage.setTitle("TIPWeb Database Toolset");
        primaryStage.show();

//        initializeConnectToDatabaseWindow(primaryStage);
    }

//    public void updateBeforeProcess(String partNumber, String businessUnit, String module) {
//        String text = "Processing Part Number: " + partNumber + " and Business Unit: "+ businessUnit + " for Module: " + module;
//        Platform.runLater(() -> currentAction.setText(text));
//        Log.appendLog(text);
//    }
//
//    public void updateAfterProcess(boolean isCompleted, String moduleName, String elapsedTime) {
//        String text = "Process for Module: " + moduleName;
//        text += isCompleted ? "... Completed." : "... Failed";
//        text += "\n  " + elapsedTime;
//        Log.appendLog(text);
//    }
//
//    public void updateDetailsLogScreen(String logText) {
//        if (detailedLogScreenText == null) {
//            detailedLogScreenText = new StringBuilder();
//        }
//        detailedLogScreenText.append(logText);
//    }
//
//    public void processFinished(){
//        startProcessButton.setDisable(false);
//        fileChooser.setDisable(false);
//        mainMenuBar.setDisable(false);
//        String text = "Process Finished!";
//        Platform.runLater(() -> currentAction.setText(text));
//        Log.appendLog(text);
//        Log.appendLineBreak();
//        //For making sure all the log is written in the detailed log screen.
//        try {
//            Thread.sleep(100);
//            logTask = null;
//        } catch (InterruptedException e) {
//            e.printStackTrace();
//        }
//    }
//
//    private void initializeLogWindow() {
//        logDetailsController = new LogDetailsController();
//    }
//
//    private void initializeConnectToDatabaseWindow(Stage stage) {
//        connectToDatabaseController = new ConnectToDatabaseController(currentConnectionSettings, stage);
//    }
//
//    private void initializeAboutWindow() {
//        aboutWindowController = new AboutWindowController();
//    }
//
//    private void aboutMenuClicked() {
//        aboutWindowController.start();
//    }
//
//    private void startLogThread() {
//        logTask = new Task<Void>() {
//            @Override
//            protected Void call() throws Exception {
//                while (true) {
//                    Thread.sleep(100);
//                    if (detailedLogScreenText.length() > 0) {
//                        Platform.runLater(() -> {
//                            logDetailsController.populateLog(detailedLogScreenText.toString() + "\n");
//                            detailedLogScreenText.setLength(0);
//                        });
//                    }
//                }
//            }
//        };
//        new Thread(logTask).start();
//    }
}
