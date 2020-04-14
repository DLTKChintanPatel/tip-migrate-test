// LINT_TAG 374C192C018392686A62BAA00FB54CA1EBC3222433C204794E999C2F879837A
package com.tiptech.cleandbtool.controllers;

import com.jfoenix.controls.JFXTextArea;
import javafx.fxml.FXML;
import javafx.fxml.Initializable;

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
