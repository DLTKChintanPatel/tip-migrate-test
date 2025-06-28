package com.tiptech.cleandbtool.views.uielements;


import javafx.geometry.Pos;
import javafx.scene.control.TextField;
import javafx.scene.layout.AnchorPane;

public class CurrentActionTextField extends TextField {
    public CurrentActionTextField(double prefWidth, double prefHeight, double scaleValue) {
        this.setEditable(false);
        this.setAlignment(Pos.CENTER);
        this.setPrefSize(prefWidth * scaleValue, prefHeight * scaleValue);
        AnchorPane.setBottomAnchor(this, 90.0*scaleValue);
        AnchorPane.setRightAnchor(this, 40.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 40.0*scaleValue);
    }
}
