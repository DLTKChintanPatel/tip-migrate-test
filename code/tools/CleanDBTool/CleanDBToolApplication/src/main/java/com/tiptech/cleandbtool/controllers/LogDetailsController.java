// LINT_TAG 331D6E97912C61EED0D66AEC5680776FB3E4022630A9D996BB917B306A9AB2CF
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
