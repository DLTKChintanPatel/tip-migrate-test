package com.tiptech.cleandbtool.views.uielements;

import com.tiptech.cleandbtool.entities.enums.Enums;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.StackPane;

public class ProgressStackPane extends StackPane {
    public ProgressStackPane(double prefWidth, double prefHeight, double scaleValue) {
        this.setPrefSize(prefWidth * scaleValue, prefHeight * scaleValue);
        AnchorPane.setTopAnchor(this, 90.0*scaleValue);
        AnchorPane.setRightAnchor(this, 183.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 183.0*scaleValue);
    }
}
