package com.tiptech.partnumbercleanup;

import java.io.FileInputStream;
import java.net.URL;
import javafx.application.Application;
import javafx.fxml.FXMLLoader;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.scene.image.Image;
import javafx.stage.Stage;
import javax.swing.ImageIcon;

/**
 *
 * @author arifin
 */
public class PartNumberCleanUp extends Application {

    @Override
    public void start(Stage stage) throws Exception {
        (new MainWindowController()).start(stage);
    }

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        launch(args);
    }

}
