package com.tiptech.cleandbtool.controllers;


import java.io.File;
import java.util.List;

import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.dto.ItemMaster;
import com.tiptech.cleandbtool.entities.enums.Settings;
import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import com.tiptech.cleandbtool.services.ItemMasterService;
import com.tiptech.cleandbtool.services.ProcessService;
import com.tiptech.cleandbtool.utils.Log;
import com.tiptech.cleandbtool.utils.Utils;
import javafx.application.Platform;
import javafx.geometry.Pos;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.image.Image;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.StackPane;
import javafx.scene.text.TextAlignment;
import javafx.stage.FileChooser;
import javafx.stage.Stage;
import com.tiptech.cleandbtool.views.uielements.RingProgressIndicator;

import static java.util.Objects.isNull;

public class MainWindowController{

    MenuBar mainMenuBar;
    Menu dbMenu;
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

    ConnectToDatabaseService connectToDatabaseService;
    ConnectionSettings currentConnectionSettings;

    double scaleValue = 0.8;
    LogDetailsController logDetailsController;
    ConnectToDatabaseController connectToDatabaseController;
    int totalPartNumber;

    public void initUiElements() {
        this.scaleValue = Settings.scaleValue;
        mainAnchorPane = new AnchorPane();
        mainAnchorPane.setMaxSize(Settings.WINDOW_HEIGHT*scaleValue, Settings.WINDOW_HEIGHT*scaleValue);
        mainAnchorPane.setMinSize(Settings.WINDOW_HEIGHT*scaleValue, Settings.WINDOW_HEIGHT*scaleValue);
        mainAnchorPane.setStyle("-fx-background-color: FFFFFF");

        fileChooser = new Button();
        fileChooser.setAlignment(Pos.CENTER);
        fileChooser.setPrefSize(140*scaleValue, 40*scaleValue);
        fileChooser.setText("Select a File");
        fileChooser.setTextAlignment(TextAlignment.CENTER);
        fileChooser.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        AnchorPane.setTopAnchor(fileChooser, 70.0*scaleValue);
        AnchorPane.setRightAnchor(fileChooser, 610.0*scaleValue);
        AnchorPane.setLeftAnchor(fileChooser, 50.0*scaleValue);
        fileChooser.setOnAction(event -> chooseTipDirectory());

        mainMenuBar = new MenuBar();
        mainMenuBar.setPrefSize(800*scaleValue, 30*scaleValue);

        dbMenu = new Menu();
        dbMenu.setMnemonicParsing(false);
        dbMenu.setText("Database");

        editConnectionMenuItem = new MenuItem();
        editConnectionMenuItem.setMnemonicParsing(false);
        editConnectionMenuItem.setText("Edit Connection");
        editConnectionMenuItem.setOnAction(event -> editConnectionClicked());

        dbMenu.getItems().add(editConnectionMenuItem);
        mainMenuBar.getMenus().add(dbMenu);

        direcotryTxtBox = new TextField();
        direcotryTxtBox.setAlignment(Pos.CENTER);
        direcotryTxtBox.setEditable(false);
        direcotryTxtBox.setPrefSize(567.0*scaleValue, 40.0*scaleValue);
        AnchorPane.setTopAnchor(direcotryTxtBox, 70.0*scaleValue);
        AnchorPane.setRightAnchor(direcotryTxtBox, 50.0*scaleValue);
        AnchorPane.setLeftAnchor(direcotryTxtBox, 195.0*scaleValue);

        processPane = new AnchorPane();
        processPane.setStyle("-fx-border-color: #D3D3D3;");
        AnchorPane.setTopAnchor(processPane, 160.0*scaleValue);
        AnchorPane.setRightAnchor(processPane, 50.0*scaleValue);
        AnchorPane.setLeftAnchor(processPane, 50.0*scaleValue);
        AnchorPane.setBottomAnchor(processPane, 50.0*scaleValue);

        startProcessButton = new Button();
        startProcessButton.setPrefSize(230.0*scaleValue, 40.0*scaleValue);
        startProcessButton.setText("Start Process");
        startProcessButton.setOnAction(event -> startProcessClicked());
        startProcessButton.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        AnchorPane.setTopAnchor(startProcessButton, 30.0*scaleValue);
        AnchorPane.setRightAnchor(startProcessButton, 235.0*scaleValue);
        AnchorPane.setLeftAnchor(startProcessButton, 235.0*scaleValue);

        totalPartNumberLabel = new Label();
        totalPartNumberLabel.setAlignment(Pos.CENTER);
        totalPartNumberLabel.setPrefSize(340.0*scaleValue, 28.0*scaleValue);
        totalPartNumberLabel.setText("Total Part Number: 0");
        totalPartNumberLabel.setStyle("-fx-font-weight: bold;-fx-font-size: 14px;");
        AnchorPane.setTopAnchor(totalPartNumberLabel, 90.0*scaleValue);
        AnchorPane.setRightAnchor(totalPartNumberLabel, 180.0*scaleValue);
        AnchorPane.setLeftAnchor(totalPartNumberLabel, 180.0*scaleValue);

        progressStackPane = new StackPane();
        progressStackPane.setPrefSize(340.0*scaleValue, 240.0*scaleValue);
        AnchorPane.setTopAnchor(progressStackPane, 90.0*scaleValue);
        AnchorPane.setRightAnchor(progressStackPane, 183.0*scaleValue);
        AnchorPane.setLeftAnchor(progressStackPane, 183.0*scaleValue);

        currentAction = new TextField();
        currentAction.setEditable(false);
        currentAction.setAlignment(Pos.CENTER);
        currentAction.setPrefSize(600.0*scaleValue, 31.0*scaleValue);
        AnchorPane.setBottomAnchor(currentAction, 120.0*scaleValue);
        AnchorPane.setRightAnchor(currentAction, 40.0*scaleValue);
        AnchorPane.setLeftAnchor(currentAction, 40.0*scaleValue);

        currentActionLabel = new Label();
        currentActionLabel.setAlignment(Pos.CENTER);
        currentActionLabel.setText("Current Action");
        currentActionLabel.setStyle("-fx-font-weight: bold;-fx-font-size: 14px;");
        currentActionLabel.setPrefSize(130.0*scaleValue, 28.0*scaleValue);
        AnchorPane.setBottomAnchor(currentActionLabel, 90.0*scaleValue);
        AnchorPane.setRightAnchor(currentActionLabel, 285.0*scaleValue);
        AnchorPane.setLeftAnchor(currentActionLabel, 285.0*scaleValue);

        detailedLogButton = new Button();
        detailedLogButton.setText("See Detailed Log");
        detailedLogButton.setOnAction(event -> detailedLogButtonClicked());
        detailedLogButton.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        detailedLogButton.setPrefSize(230.0*scaleValue, 40.0*scaleValue);
        AnchorPane.setBottomAnchor(detailedLogButton, 30.0*scaleValue);
        AnchorPane.setRightAnchor(detailedLogButton, 235.0*scaleValue);
        AnchorPane.setLeftAnchor(detailedLogButton, 235.0*scaleValue);

        processPane.getChildren().addAll(startProcessButton, totalPartNumberLabel, progressStackPane, currentAction, currentActionLabel, detailedLogButton);

        mainAnchorPane.getChildren().addAll(fileChooser, mainMenuBar, direcotryTxtBox, processPane);
    }

    public void editConnectionClicked() {
        connectToDatabaseController.start();
    }

    public void chooseTipDirectory() {
        Stage stage = (Stage) fileChooser.getScene().getWindow();
        FileChooser fc = new FileChooser();
        File selectedFile = fc.showOpenDialog(stage);
        if (!isNull(selectedFile)) {
            startProcessButton.setDisable(false);
            detailedLogButton.setDisable(false);
            direcotryTxtBox.setText(selectedFile.getAbsolutePath());
            Utils.saveDirectory(selectedFile.getAbsolutePath());
            ItemMasterService itemMasterService = new ItemMasterService();
            List<ItemMaster> itemMasters = itemMasterService.loadPartNumbers(selectedFile.getAbsolutePath());
            totalPartNumber = itemMasters.size();
            totalPartNumberLabel.setText("Total Part Number: " + totalPartNumber);
            totalPartNumberLabel.setVisible(true);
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
        mainMenuBar.setDisable(true);
        if (progressStackPane.getChildren().size() > 0) {
            progressStackPane.getChildren().clear();
        }
        RingProgressIndicator ringProgressIndicator = new RingProgressIndicator();
        ringProgressIndicator.setMinSize(300, 300);
        ringProgressIndicator.setTotal(totalPartNumber);
        progressStackPane.getChildren().add(ringProgressIndicator);
        ProcessService processService = new ProcessService(ringProgressIndicator, this);
        processService.startProcess();
    }

    public void detailedLogButtonClicked() {
        logDetailsController.start();
    }

    public void initialize() {
        initUiElements();
        totalPartNumberLabel.setVisible(false);
        currentActionLabel.setDisable(true);
        currentAction.setDisable(true);
        detailedLogButton.setDisable(true);
        startProcessButton.setDisable(true);
        connectToDatabaseService = new ConnectToDatabaseService();
        String directory = Utils.getDirectory();
        if(!directory.isEmpty()) {
            Settings.directory = directory;
            direcotryTxtBox.setText(directory);
            ItemMasterService itemMasterService = new ItemMasterService();
            List<ItemMaster> itemMasters  = itemMasterService.loadPartNumbers(directory);
            totalPartNumber = itemMasters.size();
            totalPartNumberLabel.setText("Total Part Number: " + totalPartNumber);
            totalPartNumberLabel.setVisible(true);
            detailedLogButton.setDisable(false);
            startProcessButton.setDisable(false);
        }

        Log.mainWindowController = this;
        initializeLogWindow();

        this.currentConnectionSettings = connectToDatabaseService.checkConnection();
        if (!isNull(this.currentConnectionSettings)) {
            Log.appendLineBreak();
            Log.appendLog("Connected to Database: " + currentConnectionSettings.getDatabaseName());
        }
    }

    public void start(Stage primaryStage) throws Exception {

        initialize();
        Scene scene = new Scene(mainAnchorPane);
        primaryStage.setScene(scene);
        Image icon = new Image("/images/TIPQA.png");
        primaryStage.getIcons().add(icon);
        primaryStage.setTitle("TipQA Part Number Cleanup");
        primaryStage.show();

        initializeConnectToDatabaseWindow(primaryStage);
    }

    public void updateBeforeProcess(String partNumber, String businessUnit, String module) {
        String text = "Processing Part Number: " + partNumber + " and Business Unit: "+ businessUnit + " for Module: " + module;
        Platform.runLater(() -> currentAction.setText(text));
        Log.appendLog(text);
    }

    public void updateAfterProcess(boolean isCompleted, String moduleName, String elapsedTime) {
        String text = "Process for Module: " + moduleName;
        text += isCompleted ? "... Completed." : "... Failed";
        text += "\n  " + elapsedTime;
        Log.appendLog(text);
    }

    public void updateDetailsLogScreen(String logText) {
        if (!isNull(logDetailsController)) {
            Platform.runLater(() -> logDetailsController.populateLog(logText + "\n"));
        }
    }

    public void processFinished() {
        startProcessButton.setDisable(false);
        fileChooser.setDisable(false);
        mainMenuBar.setDisable(false);
        String text = "Process Finished!";
        Platform.runLater(() -> currentAction.setText(text));
        Log.appendLog(text);
        Log.appendLineBreak();
    }

    public void initializeLogWindow() {
        logDetailsController = new LogDetailsController();
    }

    public void initializeConnectToDatabaseWindow(Stage stage) {
        connectToDatabaseController = new ConnectToDatabaseController(currentConnectionSettings, stage);
    }
}
