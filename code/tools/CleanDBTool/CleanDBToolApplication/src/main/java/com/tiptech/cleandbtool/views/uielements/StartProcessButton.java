package com.tiptech.cleandbtool.views.uielements;

import javafx.scene.control.Button;
import javafx.scene.layout.AnchorPane;

public class StartProcessButton extends Button {
    public StartProcessButton(double prefWidth, double prefHeight, double scaleValue) {
        this.setPrefSize(prefWidth * scaleValue, prefHeight * scaleValue);
        this.setText("Start Process");
//        this.setOnAction(event -> startProcessClicked());
        this.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        AnchorPane.setBottomAnchor(this, 30.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 150.0*scaleValue);
    }
}
