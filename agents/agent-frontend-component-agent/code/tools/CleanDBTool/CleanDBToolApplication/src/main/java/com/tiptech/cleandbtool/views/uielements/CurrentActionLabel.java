package com.tiptech.cleandbtool.views.uielements;

import javafx.geometry.Pos;
import javafx.scene.control.Label;
import javafx.scene.layout.AnchorPane;

public class CurrentActionLabel extends Label {
    public CurrentActionLabel(double prefWidth, double prefHeight, double scaleValue) {
        this.setAlignment(Pos.CENTER);
        this.setText("Current Action");
        this.setStyle("-fx-font-weight: bold;-fx-font-size: 14px;");
        this.setPrefSize(prefWidth * scaleValue, prefHeight * scaleValue);
        AnchorPane.setBottomAnchor(this, 65.0*scaleValue);
        AnchorPane.setRightAnchor(this, 285.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 285.0*scaleValue);
    }
}
