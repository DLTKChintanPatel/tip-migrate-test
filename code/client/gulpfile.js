// LINT_TAG 5B42A465FBD4507A1D069E9D94563482330B49C3F17ADD1CBF0F532ACB76E7DE
/* eslint-disable */
'use strict';

var realFs = require('fs');
var gracefulFs = require('graceful-fs');
gracefulFs.gracefulify(realFs);
var concat = require('gulp-concat');
var ngAnnotate = require('gulp-ng-annotate');
var uglify = require('gulp-uglify-es').default;
var gulp = require('gulp');
var ts = require('gulp-typescript');
var concurrently = require('concurrently')

// To watch individually changed files
var watch = require('gulp-watch');
const { glob } = require('glob');

function convertHtmlAsync(path) {
    return new Promise((res, rej) => {

        realFs.readFile(path,{encoding: "utf-8"}, (err, data) => {
            if(data == undefined || data == null) {
                console.log("Ignore possible corrupted file " + path);
                res();
                return;
            }
            if(data.startsWith("<!-- --ignore-html-conversion -->")) {
                console.log("Ignore parsing for " + path);
                res();
                return;
            }
            if(err) {
                console.log("Error occurred while reading file " + path, err);
                res();
                return;
            }
            const template = `
    export default /*html*/\`
    ${data}
    \`;
    `;
            realFs.writeFile(path + "-modified.js", template, {encoding: "utf-8"}, (err) => {
                if(err) {
                    console.log("Error occurred while writing file " + path + "-modified.js", err);
                    res();
                } else {
                    console.log("Write " + path + "-modified.js")
                    res();
                }
            });
        });
    })
}

async function convertHtml(path) {
    try {
        convertHtmlAsync(path);
    } catch(ex) {
        console.log("Error occurred while converting " + path, ex)
    }
}

gulp.task("watch-html", () => {
    gulp.src('./src/sm_client/app/**/*.html')
        .pipe(watch('./src/sm_client/app/**/*.html', (file) => {
            convertHtml(file.path);
        }))
});

gulp.task("convert-html", () => {
    return gulp.src('./src/sm_client/app/**/*.html')
        .on("data", ({path}) => convertHtmlAsync(path));
})


// /**
//  *	This task builds the javascript files 
//  * 	and is used in the product buildscript.
//  */

// var sass = require('gulp-sass');
// var tsProject = ts.createProject("tsconfig.json");

// gulp.task("parse-typescript", function (done) {
//     tsProject.src().pipe(tsProject()).js.pipe(gulp.dest("dist/"));
//     gulp.src('./src/**/*.html')
//         .pipe(watch('./src/**/*.html'))
//         .pipe(gulp.dest('./dist/'));
//     gulp.src('./src/**/*.js')
//         .pipe(watch('./src/**/*.js'))
//         .pipe(gulp.dest('./dist/'));
//     gulp.src('./src/sm_client/app/sass/**/*.scss')
//         .pipe(sass().on('error', sass.logError))
//         .pipe(gulp.dest('./src/sm_client/app'));
//     done();
//     console.log("Manually close the execution. Ctrl + C, then Enter")
// });

// gulp.task('js', function (done) {
//   gulp.src(['product/app.js'])
//       .pipe(concat('app.min.js'))
//       .pipe(ngAnnotate())
//       .pipe(uglify({ mangle: false }))
//     .pipe(gulp.dest('product/'))
// 	done();
// });

// var $ = require('gulp-load-plugins')({DEBUG:false});
// /**
//  * List the available gulp tasks to help the confused mind - New Engineer.
//  */
// gulp.task('help', $.taskListing);
// gulp.task('default', gulp.series('help'));

// /**
//  * serve the dev environment. This is the task every developer runs.
//  */
// gulp.task('serve-dev',  function() {
//     serve();
// });

// var args = require('yargs').argv;
// //import config
// var config = require('./gulp.config')();
// /**
//  * serve the code
//  */
// function serve() {
//     var debugMode = '--inspect';
//     var nodeOptions = getNodeOptions();
// 	nodeOptions.nodeArgs = [debugMode + '=5858'];
	
// 	if (args.verbose) {
//         console.log(nodeOptions);
//     }
//     /* 
//     ddd 9/14/2016: to dynamicaly create the app/app.css from app/sass/app.scss 
//     See following link for more info:
    
//     http://stackoverflow.com/questions/31448114/how-to-transpile-compile-sass-scss-with-node-sass-and-gulp-sass-based-on-libsas

//     PlugIn link: https://www.npmjs.com/package/gulp-sass
//     */ 
//     tsProject.src().pipe(tsProject()).js.pipe(gulp.dest("dist/"));
//     gulp.src('./src/**/*.html')
//         .pipe(watch('./src/**/*.html'))
//         .pipe(gulp.dest('./dist/'));
//     gulp.src('./src/**/*.js')
//         .pipe(watch('./src/**/*.js'))
//         .pipe(gulp.dest('./dist/'));
//     gulp.src('./src/sm_client/app/sass/**/*.scss')
//         .pipe(sass().on('error', sass.logError))
//         .pipe(gulp.dest('./src/sm_client/app'));
    

//     return $.nodemon(nodeOptions)
//         /*.on('restart', ['vet'], function(ev) {           
//             log('*** nodemon restarted');
//             log('files changed:\n' + ev);
//             setTimeout(function() {
//                 browserSync.notify('reloading now ...');
//                 browserSync.reload({stream: false});
//             }, config.browserReloadDelay);
//         })*/
//         .on('start', function () {
//             log('*** nodemon started');
//             startBrowserSync();
//         })
//         .on('crash', function () {
//             log('*** nodemon crashed: script crashed for some reason');
//         })
//         .on('exit', function () {
//             log('*** nodemon exited cleanly');
//         });
// }

// var port = process.env.PORT || config.defaultPort;
// function getNodeOptions() {
//     return {
//         script: config.nodeServer,
//         delayTime: 1,
//         env: {
//             'PORT': port,
//             'NODE_ENV': 'dev'
//         },
//         watch: [config.server]
//     };
// }

// // recommended way to create a browswer-sync instance
// var bs = require('browser-sync').create();
// /**
//  * Start BrowserSync
//  * --nosync will avoid browserSync
//  */
// function startBrowserSync() {
//     if (args.nosync || bs.active) {
//         return;
//     }

//     log('Starting BrowserSync on port ' + port);
   
//     bs.init({
//         proxy: 'localhost:' + port,
// 	    port: 3000,
//         //        port: 3001,
//         //	https: {
//         //	    key: config.devSsl.key,
//         //	    cert: config.devSsl.crt
//         //	},
//         files: [
//             config.client + '**/*.*',
//             '!' + config.less,
//             config.temp + '**/*.css'
//         ],
//         ghostMode: { // these are the defaults t,f,t,t
//             clicks: true,
//             location: false,
//             forms: true,
//             scroll: true
//         },
//         socket: {
//             clients: { heartbeatTimeout: 3600000 }
//         },
//         injectChanges: true,
//         logFileChanges: true,
//         logLevel: 'debug',
//         logPrefix: 'TeeterTotter',
//         notify: true,

//             middleware: function (req, res, next) {
//                 res.setHeader('Access-Control-Allow-Origin', '*');
//                 next();
//             },

//         reloadDelay: 0 //1000
//     });

//     //gulp.watch([config.less], ['styles']).on('change', changeEvent);
// 	gulp.task('watch', function(done) {
// 		gulp.watch([config.less], gulp.series('styles')).on('change', changeEvent);
// 		gulp.watch("./src/sm_client/app/sass/**/*.scss", gulp.series('sass'));
// 		done();
// 	});
    
//     // sass injection works on change it will refresh page with new css
//     //gulp.watch("./src/sm_client/app/sass/**/*.scss", ['sass']);

//     // These don't work yet
//     // gulp.watch("./src/**/*.html", bs.reload);
//     // gulp.watch('./src/sm_client/app/components/**/*.js', ['jsscript']);
// }

// // reload methods please leave as is
// gulp.task('html', function(done) {
//     gulp.src('./src/**/*.html')
//     .pipe(watch('./src/**/*.html'))
//     .pipe(gulp.dest('./dist/'))
//     .pipe(bs.reload({stream: true}))
// 	done();
// });

// gulp.task('jsscript', function(done) {
//     gulp.src('./src/sm_client/app/**/*.js')
//     .pipe(watch('./src/sm_client/app/**/*.js'))
//     // .pipe(gulp.dest('./src/sm_client/dist'))
//     .pipe(bs.reload({stream: true}))
// 	done();
// });

// gulp.task('sass', function(done) {
//     gulp.src('./src/sm_client/app/sass/**/*.scss')
//     .pipe(sass().on('error', sass.logError))
//     .pipe(gulp.dest('./src/sm_client/app'))
//     .pipe(bs.reload({stream: true}));   
// 	done();	
// });


// // gulp.task('watch', ['serve-dev'], function () {
// //     gulp.watch("./src/sm_client/app/sass/**/*.scss", ['sass']);
// //     gulp.watch("*.html").on('change', bs.reload({stream:true}));
// //     gulp.watch('./src/sm_client/app/components/**/*.js').on('change', bs.reload({stream:true}));
// // });

// /**
//  * Log a message or series of messages using chalk's blu
//  * e color.
//  * Can pass in a string, object or array.
//  */
// function log(msg) {
//     if (typeof(msg) === 'object') {
//         for (var item in msg) {
//             if (msg.hasOwnProperty(item)) {
//                 $.util.log($.util.colors.blue(msg[item]));
//             }
//         }
//     } else {
//         $.util.log($.util.colors.blue(msg));
//     }
// }

// /**
//  * When event change is captured, log it
//  * @param  {Object} event - event that fired
//  */
// function changeEvent(event) {
//     var srcPattern = new RegExp('/.*(?=/' + config.source + ')/');
//     log('File ' + event.path.replace(srcPattern, '') + ' ' + event.type);
// }

module.exports = gulp;
