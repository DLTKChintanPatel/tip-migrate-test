package com.tiptech.sqlviewutility.controllers;

import com.tiptech.sqlviewutility.entities.Settings;
import com.tiptech.sqlviewutility.entities.enums.AboutEnum.ABOUT_INFO;
import javafx.scene.Scene;
import javafx.scene.image.Image;
import javafx.scene.image.ImageView;
import javafx.scene.layout.AnchorPane;
import javafx.scene.text.Text;
import javafx.scene.text.TextAlignment;
import javafx.scene.text.TextFlow;
import javafx.stage.Stage;

public class AboutWindowController {
    TextFlow aboutTextFlow;
    AnchorPane mainAnchorPane;
    ImageView tipDefaultImage;
    Double scaleValue;
    Stage aboutModalStage;

    public AboutWindowController() {
        initialize();
    }

    public void initUiElements() {
        this.scaleValue = Settings.SCALE_VALUE;
        mainAnchorPane = new AnchorPane();
        mainAnchorPane.setMaxSize(530.0 * scaleValue, 550.0 * scaleValue);
        mainAnchorPane.setMinSize(430.0 * scaleValue, 450.0 * scaleValue);
        mainAnchorPane.setStyle("-fx-background-color: WHITE");

        Image image = new Image("/images/default.jpg");
        tipDefaultImage = new ImageView(image);
        tipDefaultImage.setPreserveRatio(true);
        tipDefaultImage.setFitWidth(530.0 * scaleValue);
        AnchorPane.setTopAnchor(tipDefaultImage, 20.0 * scaleValue);
        AnchorPane.setRightAnchor(tipDefaultImage, 0.0 * scaleValue);
        AnchorPane.setLeftAnchor(tipDefaultImage, 0.0 * scaleValue);

        aboutTextFlow = new TextFlow();
        Text text1 = new Text(ABOUT_INFO.LICENSE_INFO.getValue());
        Text text2 = new Text("\n\n" + ABOUT_INFO.NOTICE_HEADER.getValue());
        text2.setStyle("-fx-font-weight: bold");
        Text text3 = new Text(ABOUT_INFO.NOTICE_INFO.getValue());
        AnchorPane.setTopAnchor(aboutTextFlow, 130.0 * scaleValue);
        AnchorPane.setRightAnchor(aboutTextFlow, 20.0 * scaleValue);
        AnchorPane.setLeftAnchor(aboutTextFlow, 20.0 * scaleValue);
        AnchorPane.setBottomAnchor(aboutTextFlow, 20.0 * scaleValue);
        aboutTextFlow.getChildren().addAll(text1, text2, text3);
        aboutTextFlow.setTextAlignment(TextAlignment.JUSTIFY);

        mainAnchorPane.getChildren().addAll(tipDefaultImage, aboutTextFlow);
    }

    public void initialize() {
        initUiElements();
        aboutModalStage = new Stage();
        Scene scene = new Scene(mainAnchorPane);
        aboutModalStage.setScene(scene);
        Image icon = new Image("/images/DeltekTip.png");
        aboutModalStage.getIcons().add(icon);
        aboutModalStage.setTitle("About TIPQA");
    }

    public void start() {
        aboutModalStage.show();
    }
}
