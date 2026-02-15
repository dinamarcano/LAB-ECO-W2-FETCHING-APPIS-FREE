document.addEventListener("DOMContentLoaded", function () {

    var query = new URLSearchParams(window.location.search);
    var id = query.get("id");

    if (id) {

        var container = document.getElementById("detail-container");
        if (container) container.innerHTML = "getting info...";

        fetch("https://api.jikan.moe/v4/anime/" + id)
            .then(function (res) { return res.json(); })
            .then(function (data) {

                var anime = data.data;

                if (!anime) {
                    container.innerHTML = "not found";
                    return;
                }

                var startDate = anime.aired && anime.aired.from ? anime.aired.from : "unknown";
                var endDate = anime.aired && anime.aired.to ? anime.aired.to : "unknown";

                container.innerHTML =
                    '<div class="anime-card detail">' +
                        '<img src="' + anime.images.jpg.large_image_url + '">' +
                        '<div class="anime-info">' +
                            '<h2>' + anime.title + '</h2>' +
                            '<p>' + (anime.synopsis || "no description") + '</p>' +
                            '<p>Start: ' + startDate + '</p>' +
                            '<p>End: ' + endDate + '</p>' +
                            '<a href="index.html"><button>go back</button></a>' +
                        '</div>' +
                    '</div>';

            })
            .catch(function () {
                container.innerHTML = "something went wrong";
            });

    } else {

        var list = document.getElementById("anime-container");

        fetch("https://api.jikan.moe/v4/anime")
            .then(res => res.json())
            .then(function (data) {

                list.innerHTML = "";

                for (var i = 0; i < data.data.length; i++) {

                    var a = data.data[i];
                    var text = a.synopsis ? a.synopsis.substring(0, 180) : "";

                    list.innerHTML +=
                        '<div class="anime-card">' +
                            '<img src="' + a.images.jpg.large_image_url + '">' +
                            '<div class="anime-info">' +
                                '<h2>' + a.title + '</h2>' +
                                '<p>' + text + '...</p>' +
                                '<a href="detail.html?id=' + a.mal_id + '">' +
                                    '<button>see more</button>' +
                                '</a>' +
                            '</div>' +
                        '</div>';
                }

            })
            .catch(function () {
                list.innerHTML = "couldnt load animes";
            });

    }

});
