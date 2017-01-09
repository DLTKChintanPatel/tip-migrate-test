//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.util;

import java.io.File;
import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@Component
@Scope("singleton")
public class VersionInfo {
    
    public Map<String, String> getVersionInfo(String warPath) throws Exception{
        Scanner sc = new Scanner(new File(warPath+"\\META-INF\\MANIFEST.MF"));
        Map<String, String> response = new HashMap();
        while (sc.hasNextLine()) {
            String[] line = sc.nextLine().split(": ");
            if (line.length < 2) break;
            response.put(line[0], line[1]);
        }
        return response;
    }
}
