/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package db.updater;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Objects;

/**
 *
 * @author toha
 */
public class DbUpdater {

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        try {
//            Class.forName("com.microsoft.sqlserver.jdbc.SQLServerDriver");
//            Connection con = DriverManager.getConnection("jdbc:sqlserver://192.168.1.180;instanceName=SQLEXPRESS;databaseName=v710_dev","sa","Enosis123");
//            System.out.println("Conection Driver Found Success");
//            Statement stmt=con.createStatement();
//            ResultSet rs=stmt.executeQuery("select * from G_HOST_TABLE_DATES");
//            while(rs.next())
//                System.out.println(rs.getString(1)+"  "+rs.getString(2)+"  "+rs.getString(3));
           // ConnectionSettings connection = DatabaseConnection.generateConnection();
            String directory = Utils.getDirectory();
            if(directory.isEmpty()) {
                new ChooseDirectory();
            } else {
                Settings.directory = directory;
                new MainMenu();
            }

//            new MainMenu();
           // new CreateNewDatabase();
            //new ConnectToDatabase();
        }catch(Exception ex) {
//            ex.printStackTrace();
        } 
    }
    
}
