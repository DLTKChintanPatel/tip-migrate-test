package com.tiptech.cleandbtool.views.uielements;

import javafx.scene.control.Button;
import javafx.scene.layout.AnchorPane;

public class DetailedLogButton extends Button {
    public DetailedLogButton(double prefWidth, double prefHeight, double scaleValue) {
        this.setText("See Detailed Log");
//        this.setOnAction(event -> detailedLogButtonClicked()); //TODO:
        this.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        this.setPrefSize(prefWidth * scaleValue, prefHeight * scaleValue);
        AnchorPane.setBottomAnchor(this, 30.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 405.0*scaleValue);
        AnchorPane.setRightAnchor(this, 170.0*scaleValue);
    }
}
