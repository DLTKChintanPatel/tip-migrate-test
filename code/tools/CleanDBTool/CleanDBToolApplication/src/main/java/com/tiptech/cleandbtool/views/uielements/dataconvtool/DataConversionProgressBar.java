package com.tiptech.cleandbtool.views.uielements.dataconvtool;

import javafx.geometry.Pos;
import javafx.scene.control.ProgressBar;
import javafx.scene.layout.AnchorPane;

public class DataConversionProgressBar extends ProgressBar {
    public DataConversionProgressBar(double prefWidth, double prefHeight, double scaleValue) {
        this.setDisable(true);
        this.setProgress(0);
        this.setPrefSize(prefWidth * scaleValue, prefHeight * scaleValue);
        AnchorPane.setBottomAnchor(this, 90.0*scaleValue);
        AnchorPane.setRightAnchor(this, 40.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 40.0*scaleValue);
    }
}
