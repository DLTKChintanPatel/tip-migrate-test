/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.dbupdaterapplication;

import javax.swing.SwingWorker;

/**
 *
 * @author arifin
 */
abstract class MySwingWorker extends SwingWorker{
        
        public void myPublish(int progress){
            publish(progress);
        }
       
}