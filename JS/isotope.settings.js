



var $gallery = $('.gallery').isotope({
  // options
  itemSelector: '.photo',
  layoutMode: 'masonry',
	
});

$gallery.isotope({ sortBy : 'random'})

$gallery.imagesLoaded().progress( function() {
    $gallery.isotope('layout');
})
