package com.tiptech.cleandbtool.controllers;

import com.jfoenix.controls.JFXTextArea;
import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.fxml.Initializable;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.scene.image.Image;
import javafx.stage.Modality;
import javafx.stage.Stage;

import java.awt.*;
import java.net.URL;
import java.util.ResourceBundle;

public class LogDetailsController implements Initializable {

    @FXML
    JFXTextArea LogTextArea;


    public void start(Stage window) throws Exception {

        Parent root = FXMLLoader.load(
                getClass().getClassLoader().getResource("views/LogDetails.fxml"));
        Scene scene = new Scene(root);

        Stage newWindow = new Stage();
        newWindow.setScene(scene);
        newWindow.initModality(Modality.WINDOW_MODAL);
//        newWindow.setX(window.getX() + 800);

        newWindow.setTitle("Part Number Log Details");
        javafx.scene.image.Image icon = new Image("/images/TIPQA.png");
        if (icon != null) {
            newWindow.getIcons().add(icon);
        }
        newWindow.show();
    }

    @Override
    public void initialize(URL url, ResourceBundle rb) {
        LogTextArea.setText("Sample part number cleanup log.");
        LogTextArea.setEditable(false);
    }
}
