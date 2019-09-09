/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.dbupdaterapplication;

/**
 *
 * @author toha
 */
public class DBUpdater {
     public static void main(String[] args) {
         try {
            String directory = Utils.getDirectory();
            if(directory.isEmpty()) {
                new ChooseDirectory();
            } else {
                Settings.directory = directory;
                new MainMenu();
            }
        }catch(Exception ex) {
//            ex.printStackTrace();
        } 
    }
}
