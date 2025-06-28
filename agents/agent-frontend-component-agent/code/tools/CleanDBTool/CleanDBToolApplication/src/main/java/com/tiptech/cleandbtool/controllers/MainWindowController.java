package com.tiptech.cleandbtool.controllers;

import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.views.uielements.*;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.image.Image;
import javafx.scene.layout.AnchorPane;
import javafx.stage.Stage;

public class MainWindowController{

    public static MenuBar mainMenuBar;
    MenuBar aboutMenuBar;
    AnchorPane mainAnchorPane;
    TabPane headerTabPane;
    double scaleValue = 0.8;

    public void initUiElements() {
        this.scaleValue = Settings.SCALE_VALUE;
        mainAnchorPane = new AnchorPane();
        mainAnchorPane.setMaxSize(Settings.WINDOW_WIDTH*scaleValue, Settings.WINDOW_HEIGHT*scaleValue);
        mainAnchorPane.setMinSize(Settings.WINDOW_WIDTH*scaleValue, Settings.WINDOW_HEIGHT*scaleValue);
        mainAnchorPane.setStyle("-fx-background-color: WHITE");

        mainMenuBar = new MainMenuBar(scaleValue);
        aboutMenuBar = new AboutMenuBar(scaleValue);
        headerTabPane = new HeaderTabPane(mainAnchorPane.getMaxWidth(), scaleValue);

        mainAnchorPane.getChildren().addAll(mainMenuBar, aboutMenuBar, headerTabPane);
    }

    public void initialize() {
        initUiElements();
    }

    public void start(Stage primaryStage) throws Exception {

        initialize();
        Scene scene = new Scene(mainAnchorPane);
        primaryStage.setScene(scene);
        Image icon = new Image("/images/DeltekTip.png");
        primaryStage.getIcons().add(icon);
        primaryStage.setTitle("TIP Database Toolset");
        primaryStage.show();
    }
}
