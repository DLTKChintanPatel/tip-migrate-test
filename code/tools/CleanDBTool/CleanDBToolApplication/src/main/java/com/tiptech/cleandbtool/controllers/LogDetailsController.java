// LINT_TAG 1E59C7F062B078D26182F73337D3CA21CEF201FEF64360FF4348729B1235E0B0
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
