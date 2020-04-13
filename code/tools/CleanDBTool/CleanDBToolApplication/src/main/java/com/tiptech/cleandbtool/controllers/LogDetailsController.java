package com.tiptech.cleandbtool.controllers;

import com.jfoenix.controls.JFXTextArea;
import javafx.fxml.FXML;
import javafx.fxml.Initializable;
import javafx.stage.Stage;

import java.net.URL;
import java.util.ResourceBundle;

public class LogDetailsController implements Initializable {

    @FXML
    JFXTextArea LogTextArea;

    @Override
    public void initialize(URL url, ResourceBundle rb) {
        LogTextArea.setEditable(false);
    }

    public void populateLog(String text) {
        LogTextArea.appendText(text);
    }
}
