// LINT_TAG DFA0A6E420E980B441D97546223B80541B47A0136913A6662AE73C23EA33E5B6
package com.tiptech.cleandbtool.controllers;

import com.jfoenix.controls.JFXButton;
import com.jfoenix.controls.JFXTextField;

import java.io.File;
import java.io.IOException;
import java.net.URL;
import java.util.ResourceBundle;

import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import com.tiptech.cleandbtool.services.ProcessThreadService;
import com.tiptech.cleandbtool.utils.Log;
import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.fxml.Initializable;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.scene.control.Label;
import javafx.scene.control.MenuBar;
import javafx.scene.control.MenuItem;
import javafx.scene.image.Image;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.StackPane;
import javafx.stage.FileChooser;
import javafx.stage.Modality;
import javafx.stage.Stage;
import com.tiptech.cleandbtool.views.uielements.RingProgressIndicator;

import static java.util.Objects.isNull;

public class MainWindowController implements Initializable {

    //private ConnectToDatabaseController connectToDb;

    @FXML
    MenuBar mainMenuBar;

    @FXML
    MenuItem editConnectionMenuItem;

    @FXML
    JFXButton fileChooser;

    @FXML
    JFXTextField direcotryTxtBox;

    @FXML
    StackPane progressStackPane;

    @FXML
    JFXTextField currentAction;

    @FXML
    JFXButton detailedLogButton;

    @FXML
    Label currentActionLabel;

    @FXML
    AnchorPane mainAnchorPane;

    @FXML
    Label totalPartNumberLabel;

    @FXML
    JFXButton startProcessButton;

    ConnectToDatabaseService connectToDatabaseService;
    ConnectionSettings currentConnectionSettings;

    FXMLLoader logDetailLoader;
    Stage logWindow;

    @FXML
    public void editConnectionClicked(ActionEvent event) throws Exception {
        Stage stage = (Stage) mainMenuBar.getScene().getWindow();
        FXMLLoader loader = new FXMLLoader(getClass().getClassLoader().getResource("views/ConnectToDatabase.fxml"));
        Parent root = loader.load();
        Scene scene = new Scene(root);
        Stage newWindow = new Stage();
        newWindow.setScene(scene);
        newWindow.initModality(Modality.WINDOW_MODAL);
        newWindow.initOwner(stage);
        newWindow.setTitle("Connect to a database");
        Image icon = new Image("/images/TIPQA.png");
        if (icon != null) {
            newWindow.getIcons().add(icon);
        }
        ConnectToDatabaseController connectToDatabaseController = loader.getController();
        connectToDatabaseController.populateFields(currentConnectionSettings);
        newWindow.showAndWait();
        if (!isNull(connectToDatabaseController.getCurrentConnectionSettings())) {
            this.currentConnectionSettings = connectToDatabaseController.getCurrentConnectionSettings();
        }
    }

    @FXML
    public void chooseTipDirectory(ActionEvent event) {
        Stage stage = (Stage) fileChooser.getScene().getWindow();
        FileChooser fc = new FileChooser();
        File selectedFile = fc.showOpenDialog(stage);
        if (!isNull(selectedFile)) {
            startProcessButton.setDisable(false);
            direcotryTxtBox.setText(selectedFile.getAbsolutePath());
            totalPartNumberLabel.setText("Total Part Number: 70000");
            totalPartNumberLabel.setVisible(true);
        }
    }

    @FXML
    public void startProcessClicked(ActionEvent event) {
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
        ringProgressIndicator.setInnerCircleRadius(300);
        ringProgressIndicator.setTotal(70);
        progressStackPane.getChildren().add(ringProgressIndicator);
        ProcessThreadService processThread = new ProcessThreadService(ringProgressIndicator, this);
        processThread.start();
    }
    @FXML
    public void detailedLogButtonClicked(ActionEvent event) throws Exception {
        logWindow.show();
    }

    @Override
    public void initialize(URL url, ResourceBundle rb) {
        totalPartNumberLabel.setVisible(false);
        currentActionLabel.setDisable(true);
        currentAction.setDisable(true);
        detailedLogButton.setDisable(true);
        startProcessButton.setDisable(true);
        connectToDatabaseService = new ConnectToDatabaseService();
        this.currentConnectionSettings = connectToDatabaseService.checkConnection();
        if (!isNull(this.currentConnectionSettings)) {
            Log.appendLineBreak();
            Log.appendLog("Connected to Database: " + currentConnectionSettings.getDatabaseName());
        }
        try {
            initializeLogWindow();
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    public void start(Stage stage) throws Exception {

        Parent root = FXMLLoader.load(
                getClass().getClassLoader().getResource("views/MainWindow.fxml"));
        Scene scene = new Scene(root);
        stage.setScene(scene);

        Image icon = new Image("/images/TIPQA.png");
        stage.getIcons().add(icon);
        stage.setTitle("TipQA Part Number Cleanup");

        stage.show();
    }

    public void updateBeforeProcess(String partNumber, String module) {
        String text = "Processing Part Number: " + partNumber + " for Module: " + module;
        currentAction.setText(text);
        Log.appendLog(text);
        LogDetailsController logDetailsController = logDetailLoader.getController();
        if (!isNull(logDetailsController)) {
            logDetailsController.populateLog(text + "\n");
        }
    }

    public void updateAfterProcess(boolean isCompleted, String errMsg) {
        String text = isCompleted ? "Completed." : "Error: \n"+errMsg;
        Log.appendLog(text);
        LogDetailsController logDetailsController = logDetailLoader.getController();
        if (!isNull(logDetailsController)) {
            logDetailsController.populateLog(text + "\n");
        }
    }

    public void processFinished() {
        startProcessButton.setDisable(false);
        fileChooser.setDisable(false);
        mainMenuBar.setDisable(false);
        String text = "Process Finished!";
        currentAction.setText(text);
        Log.appendLog(text);
        Log.appendLineBreak();
        LogDetailsController logDetailsController = logDetailLoader.getController();
        if (!isNull(logDetailsController)) {
            logDetailsController.populateLog(text + "\n");
        }
    }

    public void initializeLogWindow() throws IOException {
        logDetailLoader = new FXMLLoader(getClass().getClassLoader().getResource("views/LogDetails.fxml"));
        Parent root = logDetailLoader.load();
        Scene scene = new Scene(root);

        logWindow = new Stage();
        logWindow.setScene(scene);
        logWindow.initModality(Modality.WINDOW_MODAL);
//        newWindow.setX(window.getX() + 800);

        logWindow.setTitle("Part Number Log Details");
        Image icon = new Image("/images/TIPQA.png");
        logWindow.getIcons().add(icon);
    }
}
