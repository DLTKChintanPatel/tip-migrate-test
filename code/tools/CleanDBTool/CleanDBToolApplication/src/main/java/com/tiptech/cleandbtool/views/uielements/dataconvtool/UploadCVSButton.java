package com.tiptech.cleandbtool.views.uielements.dataconvtool;

import javafx.geometry.Pos;
import javafx.scene.control.Button;

public class UploadCVSButton extends Button {
    public UploadCVSButton(double scaleValue) {
        this.setAlignment(Pos.CENTER);
        this.setMnemonicParsing(false);
        this.setText("Select CVS Files");
        this.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        this.setPrefSize(150.0*scaleValue, 34.0*scaleValue);
        this.setLayoutX(30.0*scaleValue);
        this.setLayoutY(377.0*scaleValue);
//        this.setOnAction(event -> chooseFilesFromDirectory());
    }
}
