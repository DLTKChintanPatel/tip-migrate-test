// LINT_TAG C44EABA14CB2734D0B24FB201D81113A3AC62069EA4425648E43E297D03B6D60
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.util;

import com.google.cloud.translate.Translate;
import com.google.cloud.translate.Translate.TranslateOption;
import com.google.cloud.translate.TranslateOptions;
import com.google.cloud.translate.Translation;

import java.io.FileReader;
import java.io.FileWriter;
import java.util.Iterator;
import java.util.Map;
import java.util.Properties;

// Imports the Google Cloud client library

public class TIPQAInternationalization {
    
    /** Needs the Environment Variable GOOGLE_APPLICATION_CREDENTIALS set.
     *  The value is "". This account is managed and owned by Tipqahelpdesk@gmail.com.
     * Do following in newly generated language file
                1) Replace &\#39; with apostrophe(') symbol
                2) &quot; with quote(") symbol
                3) &gt; with greater-than(>) symbol
                4) &lt; with less-than(<) symbol
        Note: These are only special character used in language file while writing this document.

         You will also need to fix up the %1% constructs in the translated files. Regex replacement:

         es/fr:
         \(% (.)%\)
         \(%\1%\)

         % (.)%
         %\1%


         ko:
         % (.) %
         %\1%
     */
    public static void main(String[] args) {
        String rootFolderPath = "C:/TipGit/webserver/TipQABase/TipQAWeb/src/main/webapp/WEB-INF/lang/";
        String english_i18N_file = rootFolderPath + "language.properties.en_US";
        String english_i18N_reorderedFile = rootFolderPath + "language.properties_Sorted.en_US";

        String spanish_i18N_file = rootFolderPath + "language.properties_Updated.es_ES";
        String french_i18N_file = rootFolderPath + "language.properties_Updated.fr_FR";
        
        String chinese_i18N_file = rootFolderPath + "language.properties_Updated.zh-CN";
        String japanese_i18N_file = rootFolderPath + "language.properties_Updated.ja_JP";
        String korean_i18N_file = rootFolderPath + "language.properties_Updated.ko_KR";

        //String canadianFrench_i18N_file = rootFolderPath + "language.properties_Updated.fr-CA";
        try {
            FileReader reader = new FileReader(english_i18N_file);
            Properties english = new Properties();
            english.load(reader);
            FileWriter writer = new FileWriter(english_i18N_reorderedFile);
            english.store(writer, english_i18N_reorderedFile);
            
            /**
             * Logic to find which keys are not UPPER CASE by Standard - BEGINS
            */
            FileWriter badPropertywriter = new FileWriter(english_i18N_file+".bad");
            Properties badEnglishProperties = new Properties();
            
            
            Iterator englishIter = english.entrySet().iterator();
            String key;
            //String value;
            while (englishIter.hasNext()) {
                Map.Entry<String, String> pair = (Map.Entry<String, String>) englishIter.next();
                key = pair.getKey();
                if(!key.equals(key.toUpperCase())) {
                    badEnglishProperties.setProperty(key, pair.getValue());
                }
            }
            badEnglishProperties.store(badPropertywriter, english_i18N_file+".bad");
            if(!badEnglishProperties.isEmpty()) {
                System.err.println("The property keys are not up to standard. Please review the file with .bad extension for details");
                //System.exit(-1);
            }
            /**
             * Logic to find which keys are not UPPER CASE by Standard - ENDS
            */
            
            Properties spanishProperties = new Properties();
            FileWriter spanishWriter = new FileWriter(spanish_i18N_file);
            Properties frenchProperties = new Properties();
            FileWriter frenchWriter = new FileWriter(french_i18N_file);
            
            Properties chineseProperties = new Properties();
            FileWriter chineseWriter = new FileWriter(chinese_i18N_file);
            Properties japaneseProperties = new Properties();
            FileWriter japaneseWriter = new FileWriter(japanese_i18N_file);
            Properties koreanProperties = new Properties();
            FileWriter koreanWriter = new FileWriter(korean_i18N_file);

//            Properties canadianFrenchProperties = new Properties();
//            FileWriter canadianFrenchWriter = new FileWriter(canadianFrench_i18N_file);

            //System.getenv().put("Key", "AIzaSyBwY3HQGLSa60R1TVJQSe_B2Dbz317mtM8");
            Translate translate = TranslateOptions.newBuilder().setApiKey("AIzaSyBwY3HQGLSa60R1TVJQSe_B2Dbz317mtM8").build().getService();
            //API_KEY = AIzaSyCN-f0A7AC_L6avOKkIRYIiZz-b16YHh0Y;
            Iterator iter = english.entrySet().iterator();

            while (iter.hasNext()) {
                Map.Entry<String, String> pair = (Map.Entry<String, String>) iter.next();
                System.out.println(pair.getKey() + " = " + pair.getValue());

                Translation spanishTranslation = translate.translate(pair.getValue(), TranslateOption.sourceLanguage("en"), TranslateOption.targetLanguage("es"), Translate.TranslateOption.model("base"));
                spanishProperties.setProperty(pair.getKey(), spanishTranslation.getTranslatedText());

                Translation frenchTranslation = translate.translate(pair.getValue(), TranslateOption.sourceLanguage("en"), TranslateOption.targetLanguage("fr"), Translate.TranslateOption.model("base"));
                frenchProperties.setProperty(pair.getKey(), frenchTranslation.getTranslatedText());
                
                Translation chineseTranslation = translate.translate(pair.getValue(), TranslateOption.sourceLanguage("en"), TranslateOption.targetLanguage("zh-CN"), Translate.TranslateOption.model("base"));
                chineseProperties.setProperty(pair.getKey(), chineseTranslation.getTranslatedText());

                Translation japaneseTranslation = translate.translate(pair.getValue(), TranslateOption.sourceLanguage("en"), TranslateOption.targetLanguage("ja"), Translate.TranslateOption.model("base"));
                japaneseProperties.setProperty(pair.getKey(), japaneseTranslation.getTranslatedText());
                
                Translation koreanTranslation = translate.translate(pair.getValue(), TranslateOption.sourceLanguage("en"), TranslateOption.targetLanguage("ko"), Translate.TranslateOption.model("base"));
                koreanProperties.setProperty(pair.getKey(), koreanTranslation.getTranslatedText());

//                Translation canadianFrenchTranslation = translate.translate(pair.getValue(), TranslateOption.sourceLanguage("en"), TranslateOption.targetLanguage("fr-CA"), Translate.TranslateOption.model("base"));
//                canadianFrenchProperties.setProperty(pair.getKey(), canadianFrenchTranslation.getTranslatedText());
            }

            spanishProperties.store(spanishWriter, spanish_i18N_file);
            frenchProperties.store(frenchWriter, french_i18N_file);
            chineseProperties.store(chineseWriter, chinese_i18N_file);
            japaneseProperties.store(japaneseWriter, japanese_i18N_file);
            koreanProperties.store(koreanWriter, korean_i18N_file);
            //canadianFrenchProperties.store(canadianFrenchWriter, canadianFrench_i18N_file);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
