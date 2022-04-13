package com.tiptech.cleandbtool.views.uielements;

import com.tiptech.cleandbtool.entities.enums.Enums;
import javafx.scene.layout.AnchorPane;

public class ProcessPaneForPartNumCleanup extends AnchorPane {
    private TotalPartNumberLabel totalPartNumberLabel;
    private ProgressStackPane progressStackPane;
    private CurrentActionTextField currentAction;
    private StartProcessButton startProcessButton;
    private DetailedLogButton detailedLogButton;
    private CurrentActionLabel currentActionLabel;

    public ProcessPaneForPartNumCleanup(double scaleValue) {
        this.setStyle("-fx-border-color: #D3D3D3;");
        AnchorPane.setTopAnchor(this, 100.0*scaleValue);
        AnchorPane.setRightAnchor(this, 50.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 50.0*scaleValue);
        AnchorPane.setBottomAnchor(this, 50.0*scaleValue);

        totalPartNumberLabel = new TotalPartNumberLabel(scaleValue);

        progressStackPane = new ProgressStackPane(340.0, 240.0, scaleValue);

        currentAction = new CurrentActionTextField(600.0, 31.0, scaleValue);

        currentActionLabel = new CurrentActionLabel(130.0, 28.0, scaleValue);

        startProcessButton = new StartProcessButton(230.0, 40.0, scaleValue);
//        startProcessButton.setOnAction(event -> startProcessClicked());

        detailedLogButton = new DetailedLogButton(230.0, 40.0, scaleValue);
//        detailedLogButton.setOnAction(event -> detailedLogButtonClicked());

        this.getChildren().addAll(startProcessButton, totalPartNumberLabel, progressStackPane, currentAction, currentActionLabel, detailedLogButton);
    }

    public TotalPartNumberLabel getTotalPartNumberLabel() {
        return totalPartNumberLabel;
    }

    public ProgressStackPane getProgressStackPane() {
        return progressStackPane;
    }

    public CurrentActionTextField getCurrentAction() {
        return currentAction;
    }

    public StartProcessButton getStartProcessButton() {
        return startProcessButton;
    }

    public DetailedLogButton getDetailedLogButton() {
        return detailedLogButton;
    }

    public CurrentActionLabel getCurrentActionLabel() {
        return currentActionLabel;
    }
}
