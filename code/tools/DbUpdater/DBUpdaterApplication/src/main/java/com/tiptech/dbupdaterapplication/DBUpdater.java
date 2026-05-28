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
public class DBUpdater {c
     public static void main(String[] args) {
         if (args.length > 0) {
             com.tiptech.dbupdatercli.Main.main(args);
             return;
         }
         try {
             new ChooseDirectory();
        }catch(Exception ex) {
            ex.printStackTrace();
        }
    }
}
