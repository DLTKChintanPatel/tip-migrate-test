// LINT_TAG 7C885CD00861E70FAFA0FBB4BEABC25549ACCCAA5A525BD17A534CAC38436EE4
package com.tiptech.dbupdaterapplication;


import com.tiptech.dbupdaterapplication.utils.Enums;
import org.apache.commons.lang3.exception.ExceptionUtils;

import javax.swing.BorderFactory;
import javax.swing.JTextPane;
import javax.swing.UIManager;
import javax.swing.text.DefaultCaret;
import javax.swing.text.Style;
import javax.swing.text.StyleConstants;
import javax.swing.text.StyleContext;
import javax.swing.text.StyledDocument;
import java.awt.Color;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;

public class Log {
    private static SimpleDateFormat dateFormatter = new SimpleDateFormat("dd-MM-yyyy");
    private static JTextPane log;
    private static StyledDocument styledDocument;

    private Log() {}

    public static void initForHeadless() {
        if (styledDocument == null) {
            styledDocument = new JTextPane().getStyledDocument();
        }
    }

    public static JTextPane getInstance() {
        if(log == null) {
            createTextPane();
        }
        return log;
    }

    public static void appendLineBreak() {
        Log.appendLog("=========================================================\n");
    }

    public static void appendLog(String text) {
        Log.appendLog(text, Enums.TEXT_STYLE.REGULAR);
    }

    public static void appendLog(String text, Enums.TEXT_STYLE textStyle) {
        Log.appendLog(text, textStyle, null);
    }

    public static void appendLog(String text,  Throwable ex) {
        appendLog(text, Enums.TEXT_STYLE.REGULAR, ex);
    }

    public static void appendLog(String text, Enums.TEXT_STYLE textStyle, Throwable ex) {
        text = "  "+ text+"\n";
        try {
            styledDocument.insertString(styledDocument.getLength(), text, styledDocument.getStyle(textStyle.getValue()));
        } catch (Exception exception) {
            System.out.println("Exception : Can not Write log, " + exception.getMessage());
        }
        (new Thread() {
            public void run(String text) {
                String currentDate = dateFormatter.format(new Date());
                String logFolderPath = Utils.getAppdataDirectory() +"\\Logs";
                if(Settings.os.toLowerCase().contains("linux")) {
                    logFolderPath = logFolderPath.replaceAll("\\\\","/");
                }
                File logFolder = new File(logFolderPath);
                if(!logFolder.exists()) {
                    logFolder.mkdirs();
                }
                String logFilePath = logFolderPath+"\\"+ currentDate+".txt";
                if(Settings.os.toLowerCase().contains("linux")) {
                    logFilePath = logFilePath.replaceAll("\\\\","/");
                }
                File logFile = new File(logFilePath);
                try {
                    BufferedWriter bufferedWriter = new BufferedWriter(new FileWriter(logFile, logFile.exists()));
                    if (ex != null) {
                        text += "\n" + ExceptionUtils.getStackTrace(ex);
                    }
                    if(logFile.exists()) {
                        bufferedWriter.append(text);
                    }
                    else {
                        bufferedWriter.write(text);
                    }
                    bufferedWriter.close();
                } catch (IOException e) {
                    e.printStackTrace();
                }
            }
        }).run(text);
    }

    private static void createTextPane() {
        log = new JTextPane();
        log.setBorder(BorderFactory.createLineBorder(Color.BLACK, 1));
        log.setBackground(UIManager.getColor ( "Panel.background" ));
        styledDocument = log.getStyledDocument();
        DefaultCaret caret = (DefaultCaret) log.getCaret();
        caret.setUpdatePolicy(DefaultCaret.ALWAYS_UPDATE);
        addStylesToDocument(styledDocument);
    }

    private static void addStylesToDocument (StyledDocument doc) {
        Style def = StyleContext.getDefaultStyleContext().
                getStyle(StyleContext.DEFAULT_STYLE);
        Style regular = doc.addStyle(Enums.TEXT_STYLE.REGULAR.getValue(), def);
        StyleConstants.setFontFamily(def, "SansSerif");

        Style style = doc.addStyle(Enums.TEXT_STYLE.ITALIC.getValue(), regular);
        StyleConstants.setItalic(style, true);

        style = doc.addStyle(Enums.TEXT_STYLE.BOLD.getValue(), regular);
        StyleConstants.setBold(style, true);

        style = doc.addStyle(Enums.TEXT_STYLE.BOLD_ITALIC.getValue(), regular);
        StyleConstants.setItalic(style, true);
        StyleConstants.setBold(style, true);

        style = doc.addStyle(Enums.TEXT_STYLE.BOLD_ITALIC_UNDERLINE.getValue(), regular);
        StyleConstants.setItalic(style, true);
        StyleConstants.setBold(style, true);
        StyleConstants.setUnderline(style, true);

        style = doc.addStyle(Enums.TEXT_STYLE.BOLD_UNDERLINE.getValue(), regular);
        StyleConstants.setBold(style, true);
        StyleConstants.setUnderline(style, true);

        style = doc.addStyle(Enums.TEXT_STYLE.ITALIC_UNDERLINE.getValue(), regular);
        StyleConstants.setItalic(style, true);
        StyleConstants.setUnderline(style, true);

        style = doc.addStyle(Enums.TEXT_STYLE.UNDERLINE.getValue(), regular);
        StyleConstants.setUnderline(style, true);
    }

}


