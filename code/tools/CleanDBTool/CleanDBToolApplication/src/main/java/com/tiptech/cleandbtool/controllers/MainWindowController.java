package com.tiptech.cleandbtool.controllers;

import com.jfoenix.controls.JFXButton;
import com.jfoenix.controls.JFXTextField;

import java.io.File;
import java.net.URL;
import java.util.ResourceBundle;

import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import com.tiptech.cleandbtool.services.ProcessThreadService;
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
import javafx.stage.Stage;
import com.tiptech.cleandbtool.uielements.RingProgressIndicator;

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

    @FXML
    public void editConnectionClicked(ActionEvent event) throws Exception {
        Stage stage = (Stage) mainMenuBar.getScene().getWindow();
        (new ConnectToDatabaseController()).start(stage);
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
        ringProgressIndicator.setTotal(7000);
        progressStackPane.getChildren().add(ringProgressIndicator);
        ProcessThreadService processThread = new ProcessThreadService(ringProgressIndicator, this);
        processThread.start();
    }
    @FXML
    public void detailedLogButtonClicked(ActionEvent event) throws Exception {
        Stage stage = (Stage) detailedLogButton.getScene().getWindow();
        (new LogDetailsController()).start(stage);
    }

    @Override
    public void initialize(URL url, ResourceBundle rb) {
        totalPartNumberLabel.setVisible(false);
        currentActionLabel.setDisable(true);
        currentAction.setDisable(true);
        detailedLogButton.setDisable(true);
        startProcessButton.setDisable(true);
        connectToDatabaseService = new ConnectToDatabaseService();
        connectToDatabaseService.checkConnection();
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

    public void updateCurrentActionText(String partNumber, String module) {
        currentAction.setText("Processing Part Number: " + partNumber + " for Module: " + module);
    }

    public void processFinished() {
        startProcessButton.setDisable(false);
        fileChooser.setDisable(false);
        mainMenuBar.setDisable(false);
        currentAction.setText("Process Finished!");
    }
}
