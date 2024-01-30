//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.util;

import java.io.File;
import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@Component(value = "VersionInfo")
@Scope("singleton")
public class VersionInfo {
    
    public Map<String, String> getVersionInfo(String warPath) throws Exception{
        File manifestFile = new File(warPath + File.separator + "META-INF" + File.separator + "MANIFEST.MF");
        Map<String, String> response = new HashMap();
        
        if (manifestFile.exists() && manifestFile.canRead()) {
            Scanner sc = new Scanner(manifestFile); 
            while (sc.hasNextLine()) {
                String[] line = sc.nextLine().split(": ");
                if (line.length < 2) {
                    continue;
                }
                response.put(line[0], line[1]);
            }
        }
        return response;
    }
}
