var gulp = require('gulp');
var browserSync = require('browser-sync').create();
var htmlreplace = require('gulp-html-replace');
var sass        = require('gulp-sass');
var shell = require('gulp-shell')
var del = require('del');
var runSequence = require('run-sequence');
var fatalLevel = require('yargs').argv.fatal;
var ERROR_LEVELS = ['error', 'warning'];

//ERROR handler

function isFatal(level) {
   return ERROR_LEVELS.indexOf(level) <= ERROR_LEVELS.indexOf(fatalLevel || 'error');
}

function handleError(level, error) {
   gutil.log(error.message);
   if (isFatal(level)) {
      process.exit(1);
   }
}

function onError(error) { handleError.call(this, 'error', error);}
function onWarning(error) { handleError.call(this, 'warning', error);}


//** GULP TASKS **//

gulp.task('serve', function () {
  fatalLevel = fatalLevel || 'off';

    browserSync.init({
        server: {
            baseDir: "./"
        }
    });
    console.log("watchign scss");
    gulp.watch("app/scss/*.scss", ['sass','error']);
    console.log("watching app");
    gulp.watch("app/**/*.js").on("change", browserSync.reload);
    gulp.watch("*.html").on("change",browserSync.reload);
    gulp.watch("**/*.html").on("change",browserSync.reload);
});

// Compile sass into CSS & auto-inject into browsers
gulp.task('sass', function() {
    return gulp.src("app/scss/*.scss")
        .pipe(sass())
        .pipe(gulp.dest("app/css"))
        .pipe(browserSync.stream());
});


gulp.task('jspm-bundle', function() {
  console.log("Executing: jspm bundle-sfx --minify app/app build/app.js");
  shell.task("jspm bundle-sfx --minify app/app build/app.js");
});

gulp.task('index-js-replace', function () {
  return gulp.src('index.html')
    .pipe(htmlreplace({'js': 'app.js'}))
    .pipe(gulp.dest('./build/')
  .on('error',onError));
});

gulp.task('copy-html', function () {
  return gulp.src('./app/**/*.html').pipe(gulp.dest('./build/app/').on('error',onError));
});

gulp.task('clean-build', function (cb) {
  return del("./build/", cb)
  .then(function(paths){
    console.log('Deleted files/folders:\n', paths.join('\n'));
  })
  .catch(function(error){
    console.log("Error deleting ",JSON.stringify(error));
  });
});

gulp.task('update-packages',function(){
  console.log("npm install");
  shell.task("npm install");
  console.log("jspm install");
  shell.task("jspm install");
});

gulp.task('build', function(cb) {
  runSequence('clean-build',
              'update-packages',
              'jspm-bundle',
              'index-js-replace',
              'copy-html',
              cb);
});

//default is to serve!
gulp.task('default', function(cb) {
  runSequence('update-packages','serve');
});
