package com.tiptech.cleandbtool.views.uielements;

import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import javafx.scene.control.Alert;
import javafx.scene.control.Button;
import javafx.scene.image.Image;
import javafx.scene.image.ImageView;
import javafx.scene.layout.AnchorPane;
import javafx.stage.Stage;

public class InfoIconButton extends Button {

    public InfoIconButton(double scaleValue, String tabName) {
        Image icon = new Image("/images/info.png");
        ImageView iconView = new ImageView(icon);
        this.setGraphic(iconView);
        this.setStyle("-fx-background-color: BLACK");
        this.setPrefSize(20.0*scaleValue, 40.0*scaleValue);
        this.setOnAction(event -> showInfoModal(tabName));
        AnchorPane.setTopAnchor(this, 12.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 860.0*scaleValue);
    }

    public void showInfoModal(String tabName) {
        String infoText = null;
        Stage stage = (Stage) this.getScene().getWindow();
        Alert alert = new Alert(Alert.AlertType.INFORMATION);
        alert.setTitle("Info");
        alert.setHeaderText(null);
        alert.setGraphic(null);
        alert.initOwner(stage);
        if (tabName.equals(Enums.TAB_NAME.PART_NUMBER_CLEANUP.getValue())) {
            infoText = Enums.INFO_TEXT.PART_NUMBER_CLEANUP_INFO.getValue();
        } else if (tabName.equals(Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue())) {
            infoText = Enums.INFO_TEXT.DATA_CONVERSION_TOOL_INFO.getValue();
        }
        alert.setContentText(infoText);
        alert.show();
    }
}
