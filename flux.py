"""
Aggregateur RSS pour Portefolio 

Créateur : Yoan Fleury 
Date dernière modif : 07/12/26

But : Faire un aggregateur de flux RSS qui s'actualise X temps, et accessible via un bouton sur mon portefolio a volonté 

# Adresse RSS a mettre : https://www.it-connect.fr/feed/ (Site sur l'IT géré par Florian Brunel (une platforme d'apprentisage en ligne) ) || 
# https://www.phoronix.com/phoronix-rss.php ||
# https://github.com/GloriousEggroll/proton-ge-custom/releases/atom (Flux RSS du repo d'un Proton (Fork de Wine par Valve) open source)
# Adresse Part 2 : https://www.winehq.org/news/rss/ (Des news sur WINE)
"""

#Import 
import json
import feedparser


def flux_rss(rss=None, tag=None):
    if rss is not None:
        flux = feedparser.parse(rss)
        posts = flux.entries

        posts_details = {"Titre de la source": flux.feed.title,
                         "Lien de la source": flux.feed.link}
        post_list = []

        for post in posts:
            temp = dict()

            try:
                temp["Titre"] = post.title
                temp["lien"] = post.link
                temp["auteur"] = post.author
                temp["Date de publication"] = post.published
                temp["tags"] = [tag.term for tag in post.tags]
                temp["auteurs"] = [author.name for author in post.authors]
                temp["resumé"] = post.summary
            except:
                pass
            if tag is not None: 
                if tag in temp.get("tags", []):
                    post_list.append(temp)
            else: 
                post_list.append(temp)
        posts_details["posts"] = post_list

        return posts_details
    else:
        return None

tag_recherche = "Linux"
feed_url = "https://www.it-connect.fr/feed"

data=[]

data.append(flux_rss(rss=feed_url))


feed2 = "https://www.phoronix.com/phoronix-rss.php"
data.append(flux_rss(rss=feed2))
feed4 = "https://lwn.net/headlines/rss"
data.append(flux_rss(rss=feed4))
feed5 = "https://www.winehq.org/news/rss/"
data.append(flux_rss(rss=feed5))

if data:
    with open("feeds.json", "w", encoding="utf-8") as file:
        json.dump(data, file, indent=2, ensure_ascii=False)

