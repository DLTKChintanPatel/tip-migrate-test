package com.tiptech.cleandbtool.views.uielements.dataconvtool;


import javafx.scene.control.Label;

public class BUComboBoxLabel extends Label {
    public BUComboBoxLabel(double scaleValue) {
        this.setText("Business Unit:");
//        this.setPrefSize(100.0*scaleValue, 10.0*scaleValue);
        this.setStyle("-fx-font-weight: bold;");
        this.setLayoutX(455.0*scaleValue);
        this.setLayoutY(5.0*scaleValue);
    }
}
