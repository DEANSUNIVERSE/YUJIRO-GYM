#include <iostream>
#include <string>

using namespace std;

int main(int argc, char* argv[]) {
    // Basic fallback calculation for demo
    double weight = 75.0; // kg
    double height = 175.0; // cm
    int age = 25;

    // Daily Calorie BMR Estimate (Mifflin-St Jeor Equation)
    double bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    double workoutCalories = bmr * 1.55; // Moderate active gym target

    cout << "{\"status\":\"SUCCESS\", \"bmr\":" << bmr << ", \"targetCalories\":" << workoutCalories << "}" << endl;

    return 0;
}