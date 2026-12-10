<?php

namespace App\DataFixtures;

use App\Entity\Car;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;

class CarFixtures extends Fixture
{
    public const CARS = [
        ['brand' => 'Peugeot', 'model' => '208', 'category' => 'Citadine', 'seats' => 5, 'transmission' => 'Automatique', 'fuel' => 'Essence', 'price' => 45, 'image' => 'peugeot-208.png'],
        ['brand' => 'Renault', 'model' => 'Clio 6', 'category' => 'Citadine', 'seats' => 5, 'transmission' => 'Automatique', 'fuel' => 'Hybride', 'price' => 42, 'image' => 'renault-clio-6.png'],
        ['brand' => 'Renault', 'model' => 'Captur', 'category' => 'SUV', 'seats' => 5, 'transmission' => 'Automatique', 'fuel' => 'Hybride', 'price' => 55, 'image' => 'renault-captur.png'],
        ['brand' => 'DS', 'model' => '4', 'category' => 'Berline', 'seats' => 5, 'transmission' => 'Automatique', 'fuel' => 'Hybride', 'price' => 75, 'image' => 'ds-4.jpg'],
        ['brand' => 'Peugeot', 'model' => '3008', 'category' => 'SUV', 'seats' => 5, 'transmission' => 'Automatique', 'fuel' => 'Hybride', 'price' => 65, 'image' => 'peugeot-3008.png'],
        ['brand' => 'Citroën', 'model' => 'C3 Aircross', 'category' => 'SUV', 'seats' => 5, 'transmission' => 'Automatique', 'fuel' => 'Hybride', 'price' => 45, 'image' => 'citroen-c3-aircross.jpg'],
    ];

    public function load(ObjectManager $manager): void
    {
        foreach (self::CARS as $data) {
            $car = new Car();
            $car->setBrand($data['brand']);
            $car->setModel($data['model']);
            $car->setCategory($data['category']);
            $car->setSeats($data['seats']);
            $car->setTransmission($data['transmission']);
            $car->setFuel($data['fuel']);
            $car->setPricePerDay($data['price']);
            $car->setImage($data['image']);
            $car->setDescription('Une ' . $data['category'] . ' ' . $data['brand'] . ' confortable et économique, idéale pour vos déplacements.');

            $manager->persist($car);
        }

        $manager->flush();
    }
}
