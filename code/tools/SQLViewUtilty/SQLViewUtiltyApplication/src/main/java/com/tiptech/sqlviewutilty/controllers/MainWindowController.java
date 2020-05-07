package com.tiptech.sqlviewutilty.controllers;

import javafx.application.Platform;
import javafx.concurrent.Task;
import javafx.geometry.Pos;
import javafx.scene.Scene;
import javafx.scene.control.Button;
import javafx.scene.control.Label;
import javafx.scene.control.Menu;
import javafx.scene.control.MenuBar;
import javafx.scene.control.MenuItem;
import javafx.scene.control.TextField;
import javafx.scene.image.Image;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.StackPane;
import javafx.scene.text.TextAlignment;
import javafx.stage.FileChooser;
import javafx.stage.Stage;
import com.tiptech.sqlviewutilty.entities.Settings;

import java.io.File;

import static java.util.Objects.isNull;

public class MainWindowController{

    MenuBar mainMenuBar;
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


    double scaleValue = 0.8;
    int totalPartNumber;
    StringBuilder detailedLogScreenText;

    Task<Void> logTask;

    public void initUiElements() {
        this.scaleValue = Settings.SCALE_VALUE;
        mainAnchorPane = new AnchorPane();
        mainAnchorPane.setMaxSize(Settings.WINDOW_HEIGHT*scaleValue, Settings.WINDOW_WIDTH*scaleValue);
        mainAnchorPane.setMinSize(Settings.WINDOW_HEIGHT*scaleValue, Settings.WINDOW_WIDTH*scaleValue);
        mainAnchorPane.setStyle("-fx-background-color: WHITE");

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
        mainMenuBar.setPrefSize(720.0*scaleValue, 30.0*scaleValue);
        AnchorPane.setRightAnchor(mainMenuBar, 80.0*scaleValue);

        dbMenu = new Menu();
        dbMenu.setMnemonicParsing(false);
        dbMenu.setText("Database");

        editConnectionMenuItem = new MenuItem();
        editConnectionMenuItem.setMnemonicParsing(false);
        editConnectionMenuItem.setText("Edit Connection");
        editConnectionMenuItem.setOnAction(event -> editConnectionClicked());

        dbMenu.getItems().add(editConnectionMenuItem);
        mainMenuBar.getMenus().add(dbMenu);

        aboutMenuBar = new MenuBar();
        aboutMenuBar.setPrefSize(80.0*scaleValue, 30.0*scaleValue);
        AnchorPane.setLeftAnchor(aboutMenuBar, 720.0*scaleValue);

        aboutMenu = new Menu();
        aboutMenu.setMnemonicParsing(false);
        aboutMenuLabel = new Label("About");
        aboutMenu.setGraphic(aboutMenuLabel);
        aboutMenuLabel.setOnMouseClicked(mouseEvent -> aboutMenuClicked());

        aboutMenuBar.getMenus().add(aboutMenu);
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

        mainAnchorPane.getChildren().addAll(fileChooser, mainMenuBar, aboutMenuBar, direcotryTxtBox, processPane);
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
        currentActionLabel.setDisable(false);
        currentAction.setDisable(false);
        detailedLogButton.setDisable(false);
        startProcessButton.setDisable(true);
        fileChooser.setDisable(true);
        mainMenuBar.setDisable(true);
        if (progressStackPane.getChildren().size() > 0) {
            progressStackPane.getChildren().clear();
        }
    }

    public void detailedLogButtonClicked() {
    }

    public void initialize() {
        initUiElements();
        totalPartNumberLabel.setVisible(false);
        currentActionLabel.setDisable(true);
        currentAction.setDisable(true);
        detailedLogButton.setDisable(true);
        startProcessButton.setDisable(true);
            totalPartNumber = 100;
            totalPartNumberLabel.setText("Total Part Number: " + totalPartNumber);
            totalPartNumberLabel.setVisible(true);
            detailedLogButton.setDisable(false);
            startProcessButton.setDisable(false);

        initializeLogWindow();
        initializeAboutWindow();
        detailedLogScreenText = new StringBuilder();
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
