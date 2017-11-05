/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

import java.io.File;
import java.util.HashMap;
import java.util.Map;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

/**
 *
 * @author Niraj
 */
public class TransactionDefinitionsXMLParser {
    
    public Map<String, Boolean> readTransactionDefinitions(File transactionDefinitionsFile) {
        
        Map<String, Boolean> definitionMap = new HashMap<String, Boolean>();
        try{
            DocumentBuilderFactory dbFactory = DocumentBuilderFactory.newInstance();
            DocumentBuilder dBuilder = dbFactory.newDocumentBuilder();
            Document doc = dBuilder.parse(transactionDefinitionsFile);
            doc.getDocumentElement().normalize();

            NodeList nodeList = doc.getElementsByTagName("*");
            
            for (int i = 0; i < nodeList.getLength(); i++) {
                Node node = nodeList.item(i);
                if (node.getNodeType() == Node.ELEMENT_NODE && !node.hasAttributes()) {
                     String key = node.getNodeName();
                     Boolean value = Boolean.valueOf(node.getTextContent());
                     definitionMap.put(key, value);
                }
            }
        }catch(Exception e){
            e.printStackTrace();
            System.out.print("transactionDefinitions.xml is not parsable."); 
        }
        return definitionMap;
    }
}
