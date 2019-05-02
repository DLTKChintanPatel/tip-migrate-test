// LINT_TAG ADE86B6E3C9496383C43A556841E61C9915A65B05CD37D950A4B138C62D62FE0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.util;

import java.io.FileReader;
import java.io.FileWriter;
import java.util.Iterator;
import java.util.Map;
import java.util.Properties;
// Imports the Google Cloud client library
import com.google.cloud.translate.Translate;
import com.google.cloud.translate.Translate.TranslateOption;
import com.google.cloud.translate.TranslateOptions;
import com.google.cloud.translate.Translation;

public class TIPQAInternationalization {
    
    /** Needs the Environment Variable GOOGLE_APPLICATION_CREDENTIALS set.
     *  The value is "". This account is managed and owned by Tipqahelpdesk@gmail.com.
     * Do following in newly generated language file
                1) Replace &\#39; with apostrophe(') symbol
                2) &quot; with quote(") symbol
                3) &gt; with greater-than(>) symbol
                4) &lt; with less-than(<) symbol
        Note: These are only special character used in language file while writing this document.
     */
    public static void main(String[] args) {
        String rootFolderPath = "C:/Work/Git/TIPQAWeb/server/TipQABase/TipQAWeb/src/main/webapp/WEB-INF/lang/";
        String english_i18N_file = rootFolderPath + "language.properties.en_US";
        String english_i18N_reorderedFile = rootFolderPath + "language.properties_Sorted.en_US";

        String spanish_i18N_file = rootFolderPath + "language.properties_Updated.es_ES";
        String french_i18N_file = rootFolderPath + "language.properties_Updated.fr_FR";

        
        try {
            FileReader reader = new FileReader(english_i18N_file);
            Properties english = new Properties();
            english.load(reader);
            FileWriter writer = new FileWriter(english_i18N_reorderedFile);
            english.store(writer, english_i18N_reorderedFile);

            Properties spanishProperties = new Properties();
            FileWriter spanishWriter = new FileWriter(spanish_i18N_file);
            Properties frenchProperties = new Properties();
            FileWriter frenchWriter = new FileWriter(french_i18N_file);

            
            Translate translate = TranslateOptions.newBuilder().setApiKey("AIzaSyCN-f0A7AC_L6avOKkIRYIiZz-b16YHh0Y").build().getService();
            //API_KEY = AIzaSyCN-f0A7AC_L6avOKkIRYIiZz-b16YHh0Y;
            Iterator iter = english.entrySet().iterator();

            while (iter.hasNext()) {
                Map.Entry<String, String> pair = (Map.Entry<String, String>) iter.next();
                System.out.println(pair.getKey() + " = " + pair.getValue());

                Translation spanishTranslation = translate.translate(pair.getValue(), TranslateOption.sourceLanguage("en"), TranslateOption.targetLanguage("es"));
                spanishProperties.setProperty(pair.getKey(), spanishTranslation.getTranslatedText());

                Translation frenchTranslation = translate.translate(pair.getValue(), TranslateOption.sourceLanguage("en"), TranslateOption.targetLanguage("fr"));
                frenchProperties.setProperty(pair.getKey(), frenchTranslation.getTranslatedText());
            }

            spanishProperties.store(spanishWriter, spanish_i18N_file);
            frenchProperties.store(frenchWriter, french_i18N_file);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
