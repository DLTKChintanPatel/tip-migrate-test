package com.tiptech.sqlviewutilty.services;

import java.io.File;
import java.io.IOException;

public class FileCopyService {
    File sourceLocation;
    File targetLocation;


    public void FileCopyService(File sourceLocation, File targetLocation) throws IOException {
        this.sourceLocation = sourceLocation;
        this.targetLocation = targetLocation;
    }

    public  void startCopy(){

    }
}
