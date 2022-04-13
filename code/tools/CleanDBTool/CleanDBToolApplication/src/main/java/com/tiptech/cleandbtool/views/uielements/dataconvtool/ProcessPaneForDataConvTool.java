package com.tiptech.cleandbtool.views.uielements.dataconvtool;

import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.views.uielements.CurrentActionLabel;
import com.tiptech.cleandbtool.views.uielements.CurrentActionTextField;
import com.tiptech.cleandbtool.views.uielements.DetailedLogButton;
import com.tiptech.cleandbtool.views.uielements.ProgressStackPane;
import com.tiptech.cleandbtool.views.uielements.StartProcessButton;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.Pane;

public class ProcessPaneForDataConvTool extends Pane {
    private ProgressStackPane progressStackPane;
    private CurrentActionTextField currentAction;
    private StartProcessButton startProcessButton;
    private DetailedLogButton detailedLogButton;
    private CurrentActionLabel currentActionLabel;
    private DataConversionProgressBar dataConversionProgressBar;

    public ProcessPaneForDataConvTool(double scaleValue) {
        this.setStyle("-fx-border-color: #D3D3D3;");
        this.setPrefSize(700.0*scaleValue, 200.0*scaleValue);
        AnchorPane.setTopAnchor(this, 500.0*scaleValue);
        AnchorPane.setRightAnchor(this, 50.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 50.0*scaleValue);

//        progressStackPane = new ProgressStackPane(340.0, 80.0, scaleValue);

//        currentAction = new CurrentActionTextField(700.0, 30.0, scaleValue);
//        currentAction.setLayoutX(50.0*scaleValue);
//        currentAction.setLayoutY(50*scaleValue);

        dataConversionProgressBar = new DataConversionProgressBar(700.0, 30.0, scaleValue);
        dataConversionProgressBar.setLayoutX(50.0*scaleValue);
        dataConversionProgressBar.setLayoutY(50.0*scaleValue);

        currentActionLabel = new CurrentActionLabel(130.0, 28.0, scaleValue);
        currentActionLabel.setLayoutX(335.0*scaleValue);
        currentActionLabel.setLayoutY(85.0*scaleValue);

        startProcessButton = new StartProcessButton(230.0, 40.0, scaleValue);
        startProcessButton.setLayoutX(155.0*scaleValue);
        startProcessButton.setLayoutY(115.0*scaleValue);
//        startProcessButton.setOnAction(event -> startProcessClicked());

        detailedLogButton = new DetailedLogButton(230.0, 40.0, scaleValue);
        detailedLogButton.setLayoutX(410.0*scaleValue);
        detailedLogButton.setLayoutY(115.0*scaleValue);
//        detailedLogButton.setOnAction(event -> detailedLogButtonClicked());

        this.getChildren().addAll(startProcessButton, dataConversionProgressBar, currentActionLabel, detailedLogButton);
    }
}
