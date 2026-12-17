---
title: ResNet, apprentissage résiduel profond pour la reconnaissance d'images
date: 2025-06-06 13:05:00 +0100
categories: [paper_review]
tags: [paper_review, deep_learning, cnn, resnet]
description: Apprendre de meilleurs réseaux, est-ce aussi simple qu'empiler plus de couches ?
cover: resnet
strip: resnet-strip
image:
  path: /images/blog/img_resnet/ResNet_Paper_3.png
  alt: Connexion résiduelle, bloc ResNet.
permalink: /blog/posts/resnet-review-fr/
translation_en: /blog/posts/resnet-review/
lang: fr
---

## Résumé

<p class="n"><span class="ln"><b>Article original</b><br/><a href="https://arxiv.org/abs/1512.03385" lang="en">Deep Residual Learning for Image Recognition</a></span><span class="ln"><b>Dépôt GitHub</b><br/><a href="https://github.com/anyantudre/deep-learning-classics" lang="en">Deep Learning Classics: Read, Review, Recode</a></span></p>

Les réseaux de neurones plus profonds sont plus difficiles à entraîner. Nous présentons un **cadre d'apprentissage résiduel** pour **faciliter l'entraînement** de réseaux **nettement plus profonds** qu'auparavant. Nous reformulons explicitement les couches comme l'apprentissage de **fonctions résiduelles** par rapport aux entrées, au lieu de fonctions non référencées.

Nous apportons des preuves empiriques montrant que ces réseaux résiduels sont **plus faciles à optimiser** et **gagnent en précision** avec une **profondeur accrue**. Sur ImageNet, nous évaluons des réseaux résiduels jusqu'à 152 couches, *8× plus profonds que VGG* tout en restant moins complexes. Un ensemble de ces réseaux atteint 3,57 % d'erreur sur ImageNet. Ce résultat a remporté la 1ère place à l'ILSVRC 2015. Nous présentons aussi des analyses sur CIFAR-10 avec 100 et 1000 couches. La profondeur des représentations est centrale pour de nombreuses tâches de reconnaissance visuelle. Grâce à ces représentations très profondes, nous obtenons une amélioration relative de 28 % sur COCO. Les réseaux résiduels profonds sont à la base de nos soumissions ILSVRC & COCO 2015, où nous avons également remporté les 1ères places (détection ImageNet, localisation ImageNet, détection COCO, segmentation COCO).

## Contexte et problématique

L'idée dominante était : *« plus le réseau est profond, mieux c'est »*. Les **réseaux de neurones** ont pour avantage d'apprendre des **représentations de bas, moyen et haut niveau**. En théorie, la profondeur enrichit ces niveaux ; en pratique, la **reconnaissance visuelle** a beaucoup bénéficié des **modèles très profonds**.

> « Apprendre de meilleurs réseaux, est‑ce aussi simple qu'empiler plus de couches ? »
{: .prompt-info .ask }

**En bref : non.** Les auteurs montrent empiriquement qu'en augmentant la profondeur, la précision se sature puis **se dégrade** : **ajouter des couches à un modèle déjà assez profond augmente l'erreur d'entraînement et de test.** C'est contre-intuitif : un modèle plus profond pourrait en théorie au moins égaler un modèle moins profond en copiant ses paramètres et en ajoutant des couches identité, mais en pratique ce n'est pas le cas.

## Idée centrale&nbsp;: apprentissage résiduel

Le **cadre d'apprentissage résiduel profond** fait apprendre aux couches le **résidu** <i>F</i>(<i>x</i>) = <i>H</i>(<i>x</i>) − <i>x</i> au lieu de la fonction directe <i>H</i>(<i>x</i>), ce qui facilite l'optimisation ; la fonction d'origine est retrouvée comme <i>F</i>(<i>x</i>) + <i>x</i> via des **connexions courtes identité**, sans paramètre ni coût de calcul supplémentaires.

{% include figures/resnet/1.fr.html %}

Un **bloc résiduel** est défini par

<div class="eq"><p class="n">He et al., 2015, Eqn. (1)</p><p><i>y</i> = <i>F</i>(<i>x</i>, <i>W<sub>i</sub></i>) + <i>x</i>,</p><span class="no">(1)</span><button class="tex copy" data-done="Copié" data-tex="\mathbf{y} = \mathcal{F}(\mathbf{x}, \{W_i\}) + \mathbf{x}" type="button"><span>LaTeX</span></button></div>

où <i>F</i> est le résidu appris par quelques couches, et la connexion courte ajoute l'entrée <i>x</i> à la sortie de <i>F</i> par addition élément par élément ; **aucun paramètre ni coût supplémentaire**.

Les expériences sur ImageNet et CIFAR-10 montrent que :

1. les ResNets sont faciles à optimiser (convergence **plus rapide**), alors que les réseaux « plats » ont une erreur d'entraînement plus élevée quand la profondeur augmente ;
2. les ResNets profitent nettement de la profondeur et surpassent les réseaux précédents.

{% include figures/resnet/2.fr.html %}

## Points d'attention

Pour que les blocs résiduels soient cohérents, l'entrée <i>x</i> et la sortie résiduelle <i>F</i>(<i>x</i>) doivent avoir les mêmes dimensions ; sinon, une **projection linéaire** <i>W<sub>s</sub>x</i> est utilisée sur la connexion courte. Les **mappings identité** restent préférés pour leur simplicité et leur efficacité.

- Identité vs projection : trois stratégies ont été comparées (zero-padding, projection pour les dimensions croissantes, toutes les connexions en projection). Les projections n'apportent qu'un gain mineur par rapport à l'identité.
- **Blocs bottleneck** : pour accélérer l'entraînement sur ImageNet, un bloc bottleneck est introduit (`1×1`, `3×3`, `1×1`). Les connexions identité sont privilégiées pour l'efficacité.

{% include figures/resnet/3.fr.html %}

## Pourquoi ça marche&nbsp;?

La dégradation suggère que les solveurs peinent à approximer des mappings identité par plusieurs couches non linéaires. Avec la formulation résiduelle, si l'identité est optimale, les solveurs peuvent simplement pousser les poids vers zéro. En pratique, l'identité est rarement optimale, mais la reformulation **préconditionne** le problème : si la fonction optimale est plus proche de l'identité que de zéro, il est plus facile d'apprendre les perturbations par rapport à l'identité.

## Architectures et implémentation

Les réseaux résiduels sont construits en insérant des **connexions courtes** dans des réseaux plats. **Connexions identité** quand les dimensions entrée/sortie sont égales ; **projection** (1×1) ou **zero-padding** quand elles diffèrent. Les connexions qui traversent des cartes de tailles différentes utilisent un **stride de 2**.

{% include figures/resnet/4.fr.html %}

Détails (ImageNet) :

- **Augmentation de données** : côté court dans `[256, 480]`, crop `224×224`, flip.
- **Batch Normalization** après chaque conv, **pas de Dropout**.
- **SGD** : momentum `0.9`, batch `256`, LR `0.1` divisé par 10 sur plateau, `600k` itérations, weight decay `0.0001`.
{: .tight }

{% include figures/resnet/5.fr.html %}

## Idées reçues

> - La dégradation des réseaux profonds **n'est pas** due au surapprentissage.
> - La Batch Normalization limite les gradients, donc ce **n'est pas** un problème de gradient.
> - La difficulté d'entraînement vient plutôt d'une **convergence lente** que d'une dégradation du signal.
{: .prompt-warning }

## Ressources

**YouTube :**

- Aladdin Persson: [Pytorch ResNet implementation from Scratch](https://youtu.be/DkNIBBBvcPs)
- Professor Bryce: [Residual Networks and Skip Connections (DL 15)](https://youtu.be/Q1JCrG1bJ-A)
- Maciej Balawejder: [ResNet \| Paper Explained & PyTorch Implementation](https://youtu.be/wOuaGvxbtZo)
- Yannic Kilcher: [\[Classic\] Deep Residual Learning for Image Recognition (Paper Explained)](https://youtu.be/GWt6Fu05voI)
- Priyam Mazumdar: [Going Deeper with Residual Connections: ResNet Implementation](https://youtu.be/TqIU9K8nNhs)
{: .tight }

À explorer :

- [S. Ioffe and C. Szegedy. Batch normalization: Accelerating deep network training by reducing internal covariate shift. In ICML, 2015.](https://arxiv.org/abs/1502.03167)
