package com.tiptech.cleandbtool.views.uielements;

import javafx.geometry.Pos;
import javafx.scene.control.Label;
import javafx.scene.layout.AnchorPane;

public class TotalPartNumberLabel extends Label {
    public TotalPartNumberLabel(double scaleValue) {
        this.setAlignment(Pos.CENTER);
        this.setPrefSize(340.0*scaleValue, 28.0*scaleValue);
        this.setText("Total Part Number: 0");
        this.setStyle("-fx-font-weight: bold;-fx-font-size: 14px;");
        AnchorPane.setTopAnchor(this, 90.0*scaleValue);
        AnchorPane.setRightAnchor(this, 180.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 180.0*scaleValue);
    }
}
