package com.tiptech.sqlviewutilty.controllers;

import javafx.application.Platform;
import javafx.concurrent.Task;
import javafx.event.ActionEvent;
import javafx.event.EventHandler;
import javafx.geometry.Pos;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.image.Image;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.Pane;
import javafx.scene.layout.StackPane;
import javafx.scene.text.TextAlignment;
import javafx.stage.DirectoryChooser;
import javafx.stage.FileChooser;
import javafx.stage.Stage;
import com.tiptech.sqlviewutilty.entities.Settings;

import java.io.File;

import static java.util.Objects.isNull;

public class MainWindowController{

    MenuBar mainMenuBar;
    MenuBar aboutMenuBar;
//    Menu dbMenu;
    Menu aboutMenu;
//    MenuItem editConnectionMenuItem;
    Button fileChooser;
    TextField direcotryTxtBox;
    StackPane progressStackPane;
    TextField currentAction;
    Button detailedLogButton;
    Label currentActionLabel;
    AnchorPane mainAnchorPane;
    Label totalPartNumberLabel;
    Button startProcessButton;
    AnchorPane logPane;
    Label aboutMenuLabel;

    TextField sourceDirecotryPathField;
    TextField targetDirecotryPathField;

    Label copyFromDirectoryLabel;
    Label copyToDirectoryLabel;
    Label copyFromSelectedDirectoryLabel;
    Label copyToSelectedDirectoryLabel;
    Label databaseTypeLabel;
    Label interfaceTypeLabel;
    Label mrpVersionLabel;

    ComboBox databaseTypeComboBox;
    ComboBox interfaceTypeComboBox;
    ComboBox mrpVersionComboBox;

    Button exportSqlButton;
    Button sourceDirectoryChooser;
    Button targetDirectoryChooser;

    double scaleValue = 0.8;
    int totalPartNumber;
    StringBuilder detailedLogScreenText;

    Task<Void> logTask;

    public void initUiElements(Stage primaryStage) {
        this.scaleValue = Settings.SCALE_VALUE;
        mainAnchorPane = new AnchorPane();
        mainAnchorPane.setMaxSize(Settings.WINDOW_HEIGHT*scaleValue, Settings.WINDOW_WIDTH*scaleValue);
        mainAnchorPane.setMinSize(Settings.WINDOW_HEIGHT*scaleValue, Settings.WINDOW_WIDTH*scaleValue);
        mainAnchorPane.setStyle("-fx-background-color: WHITE");

        mainMenuBar = new MenuBar();
        mainMenuBar.setPrefSize(720.0*scaleValue, 30.0*scaleValue);
        AnchorPane.setRightAnchor(mainMenuBar, 80.0*scaleValue);

        aboutMenuBar = new MenuBar();
        aboutMenuBar.setPrefSize(80.0*scaleValue, 30.0*scaleValue);
        AnchorPane.setLeftAnchor(aboutMenuBar, 720.0*scaleValue);

        aboutMenu = new Menu();
        aboutMenu.setMnemonicParsing(false);
        aboutMenuLabel = new Label("About");
        aboutMenu.setGraphic(aboutMenuLabel);
        aboutMenuLabel.setOnMouseClicked(mouseEvent -> aboutMenuClicked());
        aboutMenuBar.getMenus().add(aboutMenu);

        sourceDirectoryChooser = new Button();
        sourceDirectoryChooser.setAlignment(Pos.CENTER);
        sourceDirectoryChooser.setText("Source Directory");
        sourceDirectoryChooser.setPrefSize(150 * scaleValue, 35 * scaleValue);
        sourceDirectoryChooser.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        sourceDirectoryChooser.setOnAction(event -> openSourceDirectoryChooser(primaryStage));
        AnchorPane.setTopAnchor(sourceDirectoryChooser, 70.0 * scaleValue);
        AnchorPane.setLeftAnchor(sourceDirectoryChooser, 50.0 * scaleValue);

        sourceDirecotryPathField = new TextField();
        sourceDirecotryPathField.setEditable(false);
        sourceDirecotryPathField.setPrefSize(300 * scaleValue, 35 * scaleValue);
        AnchorPane.setTopAnchor(sourceDirecotryPathField, 70.0 * scaleValue);
        AnchorPane.setRightAnchor(sourceDirecotryPathField, 50.0 * scaleValue);
        AnchorPane.setLeftAnchor(sourceDirecotryPathField, 250.0 * scaleValue);

        targetDirectoryChooser = new Button();
        sourceDirectoryChooser.setAlignment(Pos.CENTER);
        targetDirectoryChooser.setText("Target Directory");
        targetDirectoryChooser.setPrefSize(150 * scaleValue, 35 * scaleValue);
        targetDirectoryChooser.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        targetDirectoryChooser.setOnAction(event -> openTargetDirectoryChooser(primaryStage));
        AnchorPane.setTopAnchor(targetDirectoryChooser, 110 * scaleValue);
        AnchorPane.setLeftAnchor(targetDirectoryChooser, 50 * scaleValue);

        targetDirecotryPathField = new TextField();
        targetDirecotryPathField.setEditable(false);
        targetDirecotryPathField.setPrefSize(300 * scaleValue, 35 * scaleValue);
        AnchorPane.setTopAnchor(targetDirecotryPathField, 110 * scaleValue);
        AnchorPane.setRightAnchor(targetDirecotryPathField, 50.0 * scaleValue);
        AnchorPane.setLeftAnchor(targetDirecotryPathField, 250 * scaleValue);

        databaseTypeLabel = new Label();
        databaseTypeLabel.setAlignment(Pos.CENTER_LEFT);
        databaseTypeLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        databaseTypeLabel.setLayoutX(50 * scaleValue);
        databaseTypeLabel.setLayoutY(150 * scaleValue);
        databaseTypeLabel.setPrefSize(150 * scaleValue, 35 * scaleValue);
        databaseTypeLabel.setText("ERP Database Type");

        databaseTypeComboBox = new ComboBox();
        databaseTypeComboBox.setLayoutX(250 * scaleValue);
        databaseTypeComboBox.setLayoutY(150.0 * scaleValue);
        databaseTypeComboBox.setStyle("-fx-border-color: #D3D3D3; -fx-background-color: WHITE;");
        databaseTypeComboBox.setPrefSize(500 * scaleValue, 35.0 * scaleValue);
        databaseTypeComboBox.setOnAction(event -> databaseTypeChanged());

        interfaceTypeLabel = new Label();
        interfaceTypeLabel.setAlignment(Pos.CENTER_LEFT);
        interfaceTypeLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        interfaceTypeLabel.setLayoutX(50 * scaleValue);
        interfaceTypeLabel.setLayoutY(186 * scaleValue);
        interfaceTypeLabel.setPrefSize(150 * scaleValue, 35 * scaleValue);
        interfaceTypeLabel.setText("Interface Type");

        interfaceTypeComboBox = new ComboBox();
        interfaceTypeComboBox.setLayoutX(250 * scaleValue);
        interfaceTypeComboBox.setLayoutY(190 * scaleValue);
        interfaceTypeComboBox.setStyle("-fx-border-color: #D3D3D3; -fx-background-color: WHITE;");
        interfaceTypeComboBox.setPrefSize(500 * scaleValue, 35 * scaleValue);
        interfaceTypeComboBox.setOnAction(event -> interfaceTypeChanged());

        mrpVersionLabel = new Label();
        mrpVersionLabel.setAlignment(Pos.CENTER_LEFT);
        mrpVersionLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        mrpVersionLabel.setLayoutX(50 * scaleValue);
        mrpVersionLabel.setLayoutY(225 * scaleValue);
        mrpVersionLabel.setPrefSize(150 * scaleValue, 35 * scaleValue);
        mrpVersionLabel.setText("MRP Version");

        mrpVersionComboBox = new ComboBox();
        mrpVersionComboBox.setLayoutX(250 * scaleValue);
        mrpVersionComboBox.setLayoutY(230 * scaleValue);
        mrpVersionComboBox.setStyle("-fx-border-color: #D3D3D3; -fx-background-color: WHITE;");
        mrpVersionComboBox.setPrefSize(500 * scaleValue, 35 * scaleValue);
        mrpVersionComboBox.setOnAction(event -> mrpVersionChanged());


        exportSqlButton = new Button();
        exportSqlButton.setPrefSize(100.0 * scaleValue, 40.0 * scaleValue);
        exportSqlButton.setText("Export SQL");
        exportSqlButton.setOnAction(event -> startProcessClicked());
        exportSqlButton.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        AnchorPane.setTopAnchor(exportSqlButton, 280 * scaleValue);
        AnchorPane.setRightAnchor(exportSqlButton, 290.0 * scaleValue);
        AnchorPane.setLeftAnchor(exportSqlButton, 290.0 * scaleValue);

        logPane = new AnchorPane();
        logPane.setStyle("-fx-border-color: #D3D3D3;");
        AnchorPane.setTopAnchor(logPane, 335 * scaleValue);
        AnchorPane.setRightAnchor(logPane, 50.0 * scaleValue);
        AnchorPane.setLeftAnchor(logPane, 50.0 * scaleValue);
        AnchorPane.setBottomAnchor(logPane, 50.0 * scaleValue);

        mainAnchorPane.getChildren().addAll(
                mainMenuBar,
                aboutMenuBar,
                sourceDirectoryChooser,
                sourceDirecotryPathField,
                targetDirectoryChooser,
                targetDirecotryPathField,
                databaseTypeLabel,
                interfaceTypeLabel,
                mrpVersionLabel,
                databaseTypeComboBox,
                interfaceTypeComboBox,
                mrpVersionComboBox,
                exportSqlButton,
                logPane
        );
    }

    private void openTargetDirectoryChooser(Stage primaryStage) {
        DirectoryChooser directoryChooser = new DirectoryChooser();
        File selectedDirectory = directoryChooser.showDialog(primaryStage);

        if (selectedDirectory == null) {
            targetDirecotryPathField.setText("Choose Directory");
        } else {
            targetDirecotryPathField.setText(selectedDirectory.getAbsolutePath());
        }
    }

    private void openSourceDirectoryChooser(Stage primaryStage) {
        DirectoryChooser directoryChooser = new DirectoryChooser();
        File selectedDirectory = directoryChooser.showDialog(primaryStage);

        if (selectedDirectory == null) {
            sourceDirecotryPathField.setText("Choose Directory");
        } else {
            sourceDirecotryPathField.setText(selectedDirectory.getAbsolutePath());
        }
    }

    private void mrpVersionChanged() {
    }

    private void databaseTypeChanged() {
    }

    private void interfaceTypeChanged() {
    }

    public void editConnectionClicked() {
    }

    public void chooseTipDirectory() {
        Stage stage = (Stage) fileChooser.getScene().getWindow();
        FileChooser fc = new FileChooser();
        File selectedFile = fc.showOpenDialog(stage);
        if (!isNull(selectedFile)) {
            startProcessButton.setDisable(false);
            detailedLogButton.setDisable(false);
            direcotryTxtBox.setText(selectedFile.getAbsolutePath());
            totalPartNumber = 100;
            totalPartNumberLabel.setText("Total Part Number: " + totalPartNumber);
            totalPartNumberLabel.setVisible(true);
        }
    }

    public void startProcessClicked() {
//        currentActionLabel.setDisable(false);
//        currentAction.setDisable(false);
//        detailedLogButton.setDisable(false);
//        startProcessButton.setDisable(true);
//        fileChooser.setDisable(true);
//        mainMenuBar.setDisable(true);
//        if (progressStackPane.getChildren().size() > 0) {
//            progressStackPane.getChildren().clear();
//        }
    }

    public void detailedLogButtonClicked() {
    }

    public void initialize(Stage primaryStage) {
        initUiElements(primaryStage);
//        totalPartNumberLabel.setVisible(false);
//        currentActionLabel.setDisable(true);
//        currentAction.setDisable(true);
//        detailedLogButton.setDisable(true);
//        startProcessButton.setDisable(true);
//            totalPartNumber = 100;
//            totalPartNumberLabel.setText("Total Part Number: " + totalPartNumber);
//            totalPartNumberLabel.setVisible(true);
//            detailedLogButton.setDisable(false);
//            startProcessButton.setDisable(false);

        initializeLogWindow();
        initializeAboutWindow();
        detailedLogScreenText = new StringBuilder();
    }

    public void start(Stage primaryStage) throws Exception {

        initialize(primaryStage);
        Scene scene = new Scene(mainAnchorPane);
        primaryStage.setScene(scene);
        Image icon = new Image("/images/TIPQA.png");
        primaryStage.getIcons().add(icon);
        primaryStage.setTitle("TipQA SQL View Utility");
        primaryStage.show();

        initializeConnectToDatabaseWindow(primaryStage);
    }

    public void updateBeforeProcess(String partNumber, String businessUnit, String module) {
        String text = "Processing Part Number: " + partNumber + " and Business Unit: "+ businessUnit + " for Module: " + module;
        Platform.runLater(() -> currentAction.setText(text));
    }

    public void updateAfterProcess(boolean isCompleted, String moduleName, String elapsedTime) {
        String text = "Process for Module: " + moduleName;
        text += isCompleted ? "... Completed." : "... Failed";
        text += "\n  " + elapsedTime;
    }

    public void updateDetailsLogScreen(String logText) {
        detailedLogScreenText.append(logText);
    }

    public void processFinished(){
        startProcessButton.setDisable(false);
        fileChooser.setDisable(false);
        mainMenuBar.setDisable(false);
        String text = "Process Finished!";
        Platform.runLater(() -> currentAction.setText(text));
        //For making sure all the log is written in the detailed log screen.
        try {
            Thread.sleep(100);
            logTask = null;
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }

    private void initializeLogWindow() {
    }

    private void initializeConnectToDatabaseWindow(Stage stage) {
    }

    private void initializeAboutWindow() {
    }

    private void aboutMenuClicked() {
    }
}
